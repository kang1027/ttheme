import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { Cancelled } from '../core/cancelled.ts'
import { messageOf } from '../core/caught.ts'
import { aboutOf, type Work } from '../core/commons.ts'
import { codeOf, type Draft, draftOf, paletteToml, readOwnText, withPictures } from '../core/draft.ts'
import { fixGate, type Move } from '../core/fix.ts'
import {
  colorsOfTheme,
  inMode,
  type Manifest,
  otherColors,
  type PaletteEntry,
  paletteEntry,
  toTheme,
} from '../core/manifest.ts'
import { mirror } from '../core/mirror.ts'
import { type Mode, modeOf } from '../core/mode.ts'
import { fromCode, gateLines, readCodes, shareCode, withShade } from '../core/own.ts'
import { type Colors, grow, SEEDS } from '../core/seeds.ts'
import { type Block, setBlocks, setText, subjectFor } from '../core/sets.ts'
import { listOf } from '../core/slots.ts'
import { fullName, isBuiltin, nameProblem, publisherOf, type SharedPicture, slugOf, type Theme } from '../core/theme.ts'
import { upstreamFrom } from '../core/upstream.ts'
import * as msg from '../messages/craft.ts'
import { dropImage, imageKey, rackOf, showImage } from '../pictures/backdrop.ts'
import {
  available,
  find,
  gateFailures,
  readKept,
  readMarketplaces,
  shown,
  untuned,
  writeKept,
} from '../store/available.ts'
import { readInstalled } from '../store/installed.ts'
import { localMarketplaces, type Own, ownFile, ownIn, writeOwn } from '../store/local.ts'
import { type DataHome, type Homes, homesOf } from '../store/paths.ts'
import { overrideOf, readTone, tonedEntry, toneOf, withTone, writeTone } from '../store/tone.ts'
import { modeFor } from '../store/wiring.ts'
import { colorless } from '../terminals/osc.ts'
import { previewsPictures } from '../terminals/terminal.ts'
import { Backdrop } from '../tui/editor-backdrop.ts'
import { runEditor } from '../tui/editor-screen.ts'
import type { Choice, Edited, EditorOptions } from '../tui/palette-editor.ts'
import { PickerLayer } from '../tui/picker-art.ts'
import { interactive } from '../tui/terminal.ts'
import { EXIT, InputError } from './answer.ts'
import * as p from './ask.ts'
import { findFor } from './find/find.ts'
import { ensureLocal } from './marketplaces.ts'
import { bringPictures, heldPictures } from './pictures.ts'
import { type Proposal, writeProposals } from './publish.ts'
import { commit, refreshPictures, sync } from './sync.ts'
import { behindOf, clashNote, clashOf, settled } from './upstreams.ts'

export async function thisTab(): Promise<string | undefined> {
  const worn = process.env.TTHEME_WORN

  if (!worn || !interactive()) {
    return undefined
  }

  const yes = await p.confirm({ message: msg.useWorn(worn) })

  if (p.isCancel(yes) || !yes) {
    throw new Cancelled()
  }

  return worn
}

function mine(name: string, home: string): string | undefined {
  if (name.includes('/')) {
    return mineAt(home, name) ? name : undefined
  }

  const [only, ...more] = localMarketplaces(home, false).flatMap((m) =>
    [...ownIn(m.dir).keys()].flatMap((tail) => (slugOf(tail) === name ? [`${m.id}/${tail}`] : [])),
  )

  return only && more.length === 0 ? only : undefined
}

function nameIn(view: Manifest, name: string, home: string, installed: readonly string[]): string {
  const own = mine(name, home)

  return own !== undefined && !view.palettes.some((e) => e.name === own)
    ? own
    : find(view.palettes, name, installed).name
}

function sayProposed(id: string, proposals: readonly Proposal[]): void {
  if (proposals.length > 0) {
    console.log(
      msg.proposes(
        id,
        proposals.map((p) => p.work.id),
      ),
    )
  }
}

function publisherText(name: string): string {
  return isBuiltin(name) ? msg.builtinMarketplace() : publisherOf(name)
}

function whereOf(entry: PaletteEntry, works: readonly Work[]): string {
  return aboutOf(works, entry.subject)?.work.name ?? msg.anOriginal()
}

export function install(homes: Homes, manifest: Manifest, names: string[]) {
  const state = readInstalled(homes)
  const fresh = names.filter((n) => !state.palettes.includes(n))

  if (fresh.length > 0) {
    commit(homes, manifest, state, { ...state, palettes: [...state.palettes, ...fresh] })
  } else if (names.some((n) => state.palettes.includes(n))) {
    sync(homes, manifest, state)
  }

  return { state, fresh }
}

function movesText(moves: Move[]): string[] {
  const pad = Math.max(0, ...moves.map((m) => m.slot.length))

  return moves.map((m) => msg.move(m.slot.padEnd(pad), m.from, m.to, m.rule))
}

function wears(p: PaletteEntry): string {
  return JSON.stringify([p.background, p.foreground, p.cursor, p.selection, p.ansi, otherColors(p)])
}

export interface Refused {
  name: string
  why: string
}

interface Adopted {
  entries: PaletteEntry[]
  refused: Refused[]
}

async function fileInto(
  homes: Homes,
  slug: string,
  text: string,
  into: string | undefined,
  what: string,
): Promise<string> {
  const marketplace = await ensureLocal(homes, into)
  let full: string

  try {
    full = fullName(marketplace.id, slug, subjectFor(text))
  } catch (error) {
    throw new Error(msg.cannotAdd(what, messageOf(error)), { cause: error })
  }

  const problem = nameProblem(full)

  if (problem) {
    throw new Error(msg.badName(full, problem))
  }

  let subject: string | undefined

  try {
    subject = readOwnText(full, text).subject
  } catch (error) {
    throw new Error(msg.cannotAdd(what, messageOf(error)), { cause: error })
  }

  const own = ownFile(homes.configHome, full)

  if (own && own.text !== text) {
    if (!interactive()) {
      throw new Error(msg.existsHere(full))
    }

    const replace = await p.confirm({
      message: msg.replacePrompt(full, what),
      initialValue: false,
    })

    if (p.isCancel(replace) || !replace) {
      throw new Cancelled()
    }
  }

  writeOwn(homes.configHome, full, text)
  sayProposed(marketplace.id, writeProposals(homes, marketplace.dir, [subject]))

  return full
}

export async function adopt(homes: Homes, code: string, manifest: Manifest, into?: string): Promise<Adopted> {
  const known = new Map(untuned(homes, manifest, false).palettes.map((e) => [e.name, e]))
  const entries: PaletteEntry[] = []
  const placed: PaletteEntry[] = []
  const refused: Refused[] = []

  for (const entry of readCodes(code)) {
    if (publisherOf(entry.name) === '') {
      const text = paletteToml(draftOf(entry))
      const name = await fileInto(homes, entry.name, text, into, msg.inLink(entry.name))
      entries.push({ ...entry, name })
      continue
    }

    const twin = known.get(entry.name)

    if (twin && wears(twin) !== wears(entry)) {
      refused.push({
        name: entry.name,
        why: msg.differs(publisherText(entry.name), entry.name),
      })
    } else {
      entries.push(entry)
      placed.push(entry)
    }
  }

  const fresh = placed.filter((e) => !known.has(e.name))

  if (fresh.length > 0) {
    writeKept(homes.dataHome, [...readKept(homes.dataHome), ...fresh])
  }

  return { entries, refused }
}

export function isPaletteFile(arg: string): boolean {
  return /\.toml$/i.test(arg.trim())
}

export async function takeFile(homes: Homes, file: string, into: string | undefined): Promise<string[]> {
  const path = file.startsWith('~/') ? join(homedir(), file.slice(2)) : resolve(file)
  let text: string

  try {
    text = readFileSync(path, 'utf8')
  } catch {
    throw new Error(msg.cannotRead(file))
  }

  let blocks: Block[]

  try {
    blocks = setBlocks(basename(path), text).blocks
  } catch (error) {
    throw new Error(msg.cannotAdd(file, messageOf(error)), { cause: error })
  }

  const names: string[] = []

  for (const block of blocks) {
    names.push(await fileInto(homes, block.slug, block.text, into, msg.inFile(block.slug, file)))
  }

  return names
}

function problemOf(read: () => void): string | undefined {
  try {
    read()

    return undefined
  } catch (error) {
    return messageOf(error)
  }
}

function choicesOf(homes: Homes, manifest: Manifest, except: string): Choice[] {
  return available(homes, manifest, false)
    .palettes.filter((e) => e.name !== except)
    .map((e) => ({
      name: e.name,
      colors: {
        background: e.background,
        foreground: e.foreground,
        cursor: e.cursor,
        selection: e.selection,
        ansi: e.ansi,
      },
    }))
}

interface Shelf {
  count: () => number
  added: () => number
  fresh: () => SharedPicture[]
  discard: () => void
}

export function shelfFor(homes: Homes, name: string): Shelf {
  const [up, ...others] = rackOf(homes.dataHome, name).map((picture) => picture.key)
  const before = new Set(up === undefined ? [] : [up, ...others])

  return {
    count: () => rackOf(homes.dataHome, name).length,
    added: () => rackOf(homes.dataHome, name).filter((picture) => !before.has(picture.key)).length,
    fresh: () => (heldPictures(homes.dataHome, name) ?? []).filter((picture) => !before.has(imageKey(picture))),
    discard: () => {
      const gone = rackOf(homes.dataHome, name).filter((picture) => !before.has(picture.key))

      for (const picture of gone) {
        dropImage(homes.dataHome, name, picture.key)
      }

      if (up !== undefined && gone.length > 0) {
        showImage(homes.dataHome, name, up)
      }

      if (gone.length > 0) {
        refreshPictures(homes)
      }
    },
  }
}

function merged(...lists: (readonly SharedPicture[] | undefined)[]): SharedPicture[] | undefined {
  const seen = new Map(lists.flatMap((list) => list ?? []).map((picture) => [imageKey(picture), picture]))

  return seen.size > 0 ? [...seen.values()] : undefined
}

function finder(homes: Homes, name: string, text: (edited: Edited) => string): EditorOptions['find'] {
  if (!previewsPictures(process.env, readInstalled(homes).terminals)) {
    return undefined
  }

  return async (edited, start) => {
    const entry = paletteEntry(readOwnText(name, text(edited)))
    const { saved } = await findFor(homes, entry, start)

    return { ...(saved ? { note: saved } : {}), count: rackOf(homes.dataHome, name).length }
  }
}

async function editColors(options: EditorOptions, hosted = false): Promise<Edited | undefined> {
  const tty = process.stdout.isTTY === true
  const homes = homesOf()
  const terminals = readInstalled(homes).terminals
  const backdrop = tty ? Backdrop.of(process.env, homes.dataHome, options.name, terminals) : undefined
  const layer = tty ? PickerLayer.of(process.env, terminals) : undefined

  return runEditor(
    { ...options, help: process.env.TTHEME_HELP_BOX !== 'off' },
    {
      color: !colorless(),
      ...(backdrop ? { backdrop } : {}),
      ...(layer ? { layer } : {}),
      ...(hosted ? { hosted: true as const } : {}),
    },
  )
}

export async function runNew(name: string, from: string | undefined, into: string | undefined): Promise<number> {
  const homes = homesOf()
  const manifest = readMarketplaces(homes)
  const marketplace = await ensureLocal(homes, into)
  const source = from ? find(available(homes, manifest).palettes, from, readInstalled(homes).palettes) : undefined
  const full = fullName(name.includes('/') ? publisherOf(name) : marketplace.id, slugOf(name), source?.subject)
  const problem = nameProblem(full)

  if (problem) {
    throw new InputError(msg.badName(full, problem))
  }

  if (name.includes('/') && name !== full) {
    throw new InputError(msg.namedAfterWork(name, full))
  }

  if (publisherOf(full) !== marketplace.id) {
    throw new Error(msg.belongsElsewhere(marketplace.dir, marketplace.id, full))
  }

  if (ownFile(homes.configHome, full)) {
    throw new Error(msg.existsEdit(full))
  }

  if (!interactive()) {
    throw new Error(msg.needsEditor('new'))
  }

  const plain = source
    ? (shown(homes, manifest, false).palettes.find((e) => e.name === source.name) ?? source)
    : undefined

  const kept: Draft | undefined =
    source && plain ? { ...draftOf(source, full), upstream: upstreamFrom(plain) } : undefined

  const held = source ? (heldPictures(homes.dataHome, source.name) ?? source.pictures) : undefined
  const blank: Draft = { name: full, ...grow(SEEDS) }
  const rest = kept ?? blank
  const shelf = shelfFor(homes, full)

  const toml = ({ colors }: Edited) => {
    const pictures = merged(held, shelf.fresh())

    return paletteToml({ ...rest, ...colors, ...(pictures ? { pictures } : {}) })
  }

  const edited = await editColors({
    title: msg.newTitle(),
    name: full,
    ...(kept ? { colors: kept } : {}),
    palettes: choicesOf(homes, manifest, full),
    pictures: shelf.count(),
    find: finder(homes, full, toml),
    exports: exportsFor(homes, full, toml),
    decode: decoded,
    check: (e) => problemOf(() => readOwnText(full, toml(e))),
  })

  if (!edited) {
    shelf.discard()
    console.log(msg.nothingMade())

    return EXIT.unchanged
  }

  const path = writeOwn(homes.configHome, full, toml(edited))
  const proposed = writeProposals(homes, marketplace.dir, [rest.subject])
  const { state: now } = install(homes, manifest, [full])
  console.log(msg.made(full, source?.name, path))
  sayProposed(marketplace.id, proposed)
  await bringPictures(
    homes,
    available(homes, manifest).palettes.filter((e) => e.name === full),
    now.terminals,
  )
  console.log(msg.madeHint(full))

  return EXIT.done
}

function failuresOf(name: string, source: string, mode: Mode): string[] {
  const entry = inMode(paletteEntry(readOwnText(name, source)), mode)

  return gateFailures(entry).length > 0 ? gateLines(entry).filter((l) => l.startsWith('  ✗')) : []
}

export async function runEdit(name: string): Promise<number> {
  const homes = homesOf()
  const manifest = readMarketplaces(homes)
  const state = readInstalled(homes)
  const full = nameIn(available(homes, manifest, false), name, homes.configHome, state.palettes)
  const own = mineAt(homes.configHome, full)

  if (!interactive()) {
    throw new Error(msg.needsEditor('edit'))
  }

  if (!own) {
    const count = await editTone(homes, full, false)
    console.log(
      count === undefined
        ? msg.nothingChanged()
        : count === 0
          ? msg.backToOriginal(full)
          : msg.savedTuning(full, count),
    )

    return count === undefined ? EXIT.unchanged : EXIT.done
  }

  const before = own.text
  let theme: Theme

  try {
    theme = readOwnText(full, before)
  } catch (error) {
    throw new Error(msg.unreadable(full, own.path, messageOf(error)), { cause: error })
  }

  const shelf = shelfFor(homes, full)
  const listed = new Set((theme.pictures ?? []).map((picture) => imageKey(picture)))
  const mode = modeFor(homes.configHome)
  const table = mode === modeOf(theme) ? 'colors' : `colors.${mode}`
  const shade = table === 'colors' ? theme : (theme.other ?? mirror(theme))

  const clash = clashOf(
    behindOf(homes.configHome, manifest).find((b) => b.entry.name === full),
    colorsOfTheme(shade),
  )

  const rewrite = ({ colors }: Edited) => {
    const text = withPictures(
      withShade(before, colors, table),
      shelf.fresh().filter((picture) => !listed.has(imageKey(picture))),
    )

    return clash ? settled(text, clash) : text
  }

  const edited = await editColors({
    title: msg.editTitle(),
    name: full,
    colors: colorsOfTheme(shade),
    ...(clash ? { original: clash.original, against: clash.against, notice: clashNote(clash) } : {}),
    palettes: choicesOf(homes, manifest, full),
    pictures: shelf.count(),
    find: finder(homes, full, rewrite),
    exports: exportsFor(homes, full, rewrite),
    decode: decoded,
    check: (e) => problemOf(() => readOwnText(full, rewrite(e))),
  })

  if (!edited) {
    shelf.discard()
    console.log(msg.nothingChanged())

    return EXIT.unchanged
  }

  const after = rewrite(edited)

  if (after === before) {
    const kept = shelf.added() > 0
    console.log(kept ? msg.keptPictures(full) : msg.nothingChanged())

    return kept ? EXIT.done : EXIT.unchanged
  }

  writeOwn(homes.configHome, full, after)

  if (state.palettes.includes(full)) {
    sync(homes, manifest, state)
  }

  console.log(msg.savedOwn(full, state.palettes.includes(full)))
  const failing = failuresOf(full, after, mode)

  if (failing.length > 0) {
    console.log(msg.failsChecks(full, failing))
  }

  return EXIT.done
}

function shownNamed(homes: Homes, name: string): PaletteEntry {
  return find(shown(homes, readMarketplaces(homes), false).palettes, name, readInstalled(homes).palettes)
}

export async function runTone(name: string, action: string): Promise<number> {
  const homes = homesOf()

  if (action === 'reset') {
    const tone = readTone(homes.configHome)
    const base = shownNamed(homes, name)

    if (toneOf(tone, base) === undefined) {
      return EXIT.unchanged
    }

    writeTone(homes.configHome, withTone(tone, base.name, modeOf(base), {}))
    sync(homes, readMarketplaces(homes), readInstalled(homes))
    process.stderr.write(msg.backToOriginalColors())

    return 0
  }

  if (action !== 'edit') {
    throw new InputError(msg.toneTakes(action))
  }

  if (!interactive()) {
    throw new Error('needs a terminal')
  }

  const count = await editTone(homes, name, true)

  if (count === undefined) {
    return EXIT.unchanged
  }

  process.stderr.write(count === 0 ? msg.backToOriginalColors() : msg.toneSaved(count))

  return 0
}

async function editTone(homes: Homes, name: string, hosted: boolean): Promise<number | undefined> {
  const base = shownNamed(homes, name)
  const worn = tonedEntry(base, toneOf(readTone(homes.configHome), base))

  const edited = await editColors(
    {
      title: msg.editTitle(),
      name: base.name,
      colors: colorsOfTheme(toTheme(worn)),
      original: colorsOfTheme(toTheme(base)),
      tone: true,
      decode: decoded,
      check: (e) => (modeOf(e.colors) === modeOf(base) ? undefined : msg.toneKeepsMode(modeOf(base))),
    },
    hosted,
  )

  if (!edited) {
    return undefined
  }

  const tone = readTone(homes.configHome)
  const over = overrideOf(base, listOf(edited.colors))

  if (JSON.stringify(over) === JSON.stringify(toneOf(tone, base) ?? {})) {
    return undefined
  }

  writeTone(homes.configHome, withTone(tone, base.name, modeOf(base), over))
  sync(homes, readMarketplaces(homes), readInstalled(homes))

  return Object.keys(over).length
}

export function runCheck(name: string, fix = false): number {
  const homes = homesOf()
  const manifest = readMarketplaces(homes)
  const state = readInstalled(homes)
  const view = available(homes, manifest)
  const entry = find(view.palettes, name, state.palettes)
  console.log(msg.checkHeader(entry.name, whereOf(entry, view.works)))
  console.log(gateLines(entry).join('\n'))
  const failures = gateFailures(entry)

  if (failures.length === 0) {
    console.log(msg.passesChecks())

    return 0
  }

  const { theme, moves, left } = fixGate(toTheme(entry))

  if (moves.length === 0) {
    console.log(msg.noFix())

    return 1
  }

  console.log(msg.fixes(left.length === 0, movesText(moves)))
  const own = mineAt(homes.configHome, entry.name)
  const theirs = !own

  if (!fix) {
    console.log(msg.fixHint(entry.name, theirs))

    return 1
  }

  if (!own) {
    const base = find(shown(homes, manifest, false).palettes, entry.name)
    writeTone(
      homes.configHome,
      withTone(readTone(homes.configHome), entry.name, modeOf(base), overrideOf(base, listOf(colorsOfTheme(theme)))),
    )
    sync(homes, manifest, state)
    console.log(msg.savedFixTuning(entry.name))

    return left.length === 0 ? 0 : 1
  }

  const made = modeOf(find(untuned(homes, manifest, false).palettes, entry.name))
  const table = modeOf(entry) === made ? 'colors' : `colors.${modeOf(entry)}`
  const path = writeOwn(homes.configHome, entry.name, withShade(own.text, colorsOfTheme(theme), table))

  if (state.palettes.includes(entry.name)) {
    sync(homes, manifest, state)
  }

  console.log(msg.wrote(path))

  return left.length === 0 ? 0 : 1
}

function mineAt(home: string, name: string): Own | undefined {
  const marketplace = publisherOf(name)

  return !isBuiltin(name) && localMarketplaces(home, false).some((m) => m.id === marketplace)
    ? ownFile(home, name)
    : undefined
}

function decoded(text: string): Colors | undefined {
  const code = codeOf(text)

  if (!code) {
    return undefined
  }

  try {
    const [first] = fromCode(code)

    return (
      first && {
        background: first.background,
        foreground: first.foreground,
        cursor: first.cursor,
        selection: first.selection,
        ansi: first.ansi,
      }
    )
  } catch {
    return undefined
  }
}

function exportsFor(homes: Homes, full: string, text: (edited: Edited) => string): EditorOptions['exports'] {
  return {
    code: (edited) => shareCode([draftFor(homes.dataHome, paletteEntry(readOwnText(full, text(edited))))]),
    toml: (edited) => setText([{ slug: slugOf(full), text: text(edited) }]),
    command: 'ttheme add',
  }
}

export function draftFor(dataHome: DataHome, entry: PaletteEntry): Draft {
  const held = heldPictures(dataHome, entry.name) ?? entry.pictures
  const { pictures: _, ...draft } = draftOf(entry)

  return { ...draft, ...(held ? { pictures: held } : {}) }
}
