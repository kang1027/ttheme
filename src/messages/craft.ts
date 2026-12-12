import { type Mode, otherOf } from '../core/mode.ts'
import { row } from './row.ts'

export function useWorn(worn: string): string {
  return `Use ${worn}, the palette this tab shows?`
}

export function proposes(id: string, works: readonly string[]): string {
  return `  ${id} proposes ${works.join(', ')} in its works/, the commons does not hold ${works.length === 1 ? 'it' : 'them'} whole`
}

export function builtinMarketplace(): string {
  return 'the built-in marketplace'
}

export function anOriginal(): string {
  return 'an original'
}

export function move(slot: string, from: string, to: string, rule: string): string {
  return `  ${slot}  ${from} → ${to}  ${rule}`
}

export function differs(where: string, name: string): string {
  return `is already in ${where} and differs, \`ttheme add ${name}\` installs that one`
}

export function badName(full: string, problem: string): string {
  return `${full} ${problem}`
}

export function namedAfterWork(name: string, full: string): string {
  return `${name} would be named ${full}, after the work the palette it starts from is of`
}

export function inLink(name: string): string {
  return `the ${name} in the link`
}

export function inFile(slug: string, file: string): string {
  return `${slug} in ${file}`
}

export function cannotAdd(what: string, reason: string): string {
  return `${what} cannot be added, ${reason}`
}

export function cannotRead(file: string): string {
  return `${file} cannot be read`
}

export function existsHere(full: string): string {
  return `${full} already exists, run this in a terminal to replace it, or \`ttheme edit ${full}\` changes it`
}

export function replacePrompt(full: string, what: string): string {
  return `${full} already exists, replace it with ${what}?`
}

export function belongsElsewhere(dir: string, id: string, full: string): string {
  return `palettes in ${dir} are named ${id}/<palette>, ${full} belongs elsewhere`
}

export function existsEdit(full: string): string {
  return `${full} already exists, \`ttheme edit ${full}\` changes it`
}

export function needsEditor(verb: 'new' | 'edit'): string {
  return `${verb} opens the palette editor, run it in a terminal`
}

export function newTitle(): string {
  return 'New palette'
}

export function editTitle(): string {
  return 'Edit palette'
}

export function nothingMade(): string {
  return 'Nothing made'
}

export { nothingChanged } from './common.ts'

export function made(full: string, from: string | undefined, path: string): string {
  return `  + ${full}${from === undefined ? '' : `  from ${from}`}\n    ${path}`
}

export function madeHint(full: string): string {
  return `\n\`ttheme use ${full}\` uses it   \`ttheme edit ${full}\` opens it again`
}

export function backToOriginal(full: string): string {
  return `${full} is back to its original colors`
}

export function savedTuning(full: string, count: number): string {
  return row('Saved', `${full}  ${tuned(count)}, R then s in \`ttheme edit ${full}\` puts its original colors back`)
}

export function unreadable(full: string, path: string, reason: string): string {
  return `${full} in ${path} cannot be read, ${reason}`
}

export function keptPictures(full: string): string {
  return `Kept the pictures you added to ${full}`
}

export function savedOwn(full: string, installed: boolean): string {
  return row(
    'Saved',
    installed ? `${full}, new tabs and \`ttheme use\` use it` : `${full}, \`ttheme add ${full}\` installs it`,
  )
}

export function failsChecks(full: string, failing: readonly string[]): string {
  return `\nIt fails these contrast checks:\n${failing.join('\n')}\n\`ttheme check --fix ${full}\` suggests colors that pass`
}

export function toneTakes(action: string): string {
  return `tone takes edit or reset, not ${action}`
}

export function toneKeepsMode(mode: Mode): string {
  const other = otherOf(mode)

  return `A tuning keeps a ${mode} palette's background ${mode === 'dark' ? 'darker' : 'lighter'} than its text, \`ttheme ${other}\` shows its ${other} mode`
}

export function backToOriginalColors(): string {
  return 'Back to the original colors'
}

export function tuned(count: number): string {
  return `${count} ${count === 1 ? 'color' : 'colors'} tuned`
}

export function toneSaved(count: number): string {
  return `Saved  ${tuned(count)}`
}

export function checkHeader(name: string, where: string): string {
  return `${name}  ${where}\n`
}

export function passesChecks(): string {
  return '\nPasses every contrast check'
}

export function noFix(): string {
  return '\nNo color change fixes it, pick other colors'
}

export function fixes(passes: boolean, moves: readonly string[]): string {
  return `\n${passes ? 'These colors pass' : 'These colors come closer'}:\n${moves.join('\n')}`
}

export function fixHint(name: string, theirs: boolean): string {
  return `\n\`ttheme check --fix ${name}\` writes them${theirs ? ' as your tuning of it' : ''}`
}

export function savedFixTuning(name: string): string {
  return `\n${row('Saved', `as your tuning of ${name}, R then s in \`ttheme edit ${name}\` puts its original colors back`)}`
}

export function wrote(path: string): string {
  return `\n${row('Wrote', path)}`
}
