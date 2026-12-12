# How to Use ttheme

Try palettes on, pin them to folders, switch light and dark and add pictures.

## Try Palettes On

Run `ttheme` on its own. It opens Preview, where the tab shows every palette you
installed as the cursor lands on it, so you choose by looking.

```screen title="ttheme"
 >ω   Preview   Browse   ⇧ + ⇥ Browse  ◆ izumi-konata  Lucky☆Star
 Preview (2/2)         work / A-Z
 ╭───────────────────────────────╮     ╭─ Picture ──────────────────────────────────────╮
 │ ⌕ Search… e.g. kita-ikuyo |…  │     │   Pictures                                 0/0 │
 ╰───────────────────────────────╯     ╰────────────────────────────────────────────────╯
                                       ╭─ Palette ──────── Passes every contrast check ─╮
   ▸ Bocchi the Rock!  ぼっち…  1      │ Background ■ .21 .014 253°                     │
   ▾ Lucky☆Star  らき☆すた      1      │ Foreground ■ .91 .021 259°                     │
▌    ■ izumi-konata   ■ ■ ■ ■ ■ ■      │ Cursor     ■ .63 .099 249°                     │
                                       │ Selection  ■ .36 .008 256°                     │
                                       ├─ ANSI ──── Normal 0–7 ───── Bright 8–15 ───────┤
                                       │ Black      ■ .26 .013 253°  ■ .57 .013 264°    │
                                       │ Red        ■ .70 .180 359°  ■ .80 .104 359°    │
                                       │ Green      ■ .80 .134 149°  ■ .88 .142 162°    │
                                       │ Yellow     ■ .78 .121 118°  ■ .88 .175 118°    │
                                       │ Blue       ■ .67 .121 250°  ■ .74 .100 250°    │
                                       │ Magenta    ■ .78 .158 312°  ■ .87 .076 299°    │
                                       │ Cyan       ■ .73 .124 230°  ■ .82 .085 233°    │
                                       │ White      ■ .87 .012 260°  ■ .95 .020 257°    │
                                       ├────────────────────────────────────────────────┤
                                       │    Edit palette                                │
                                       ╰────────────────────────────────────────────────╯
                                            Apply   saves and uses it in this tab
  PREVIEW   ↩ use   → edit   ⇥ sample   ⌥ + c settings   ? keys                  ⎋ cancel
```

- `↑` `↓` move, and the tab shows each palette the moment the cursor lands on it.
  `→` or `enter` opens a work, `←` closes it.
- Typing filters the list. It matches palette names, works and characters, and a
  character's names in their original language too, so `hitori` and `ひとり`
  both find `gotoh-hitori`.
- From 86 columns on, the panel of the palette under the cursor sits beside the
  list: its pictures, its colors with the contrast checks they fail, and Apply.
  `→` moves into it to change them, and a click on it does too.
- `tab` shows the palette full screen in a shell session, code, a diff, logs and
  a process monitor. `⇧←` `⇧→` switch the scene, `↑` `↓` the palette, and `tab`
  or `esc` go back to the list.
- `?` lists every key of the screen you are on, and the mouse works too: what a
  click would act on lights up under the pointer. Where the window has room, a
  Help box keeps the other keys on screen; `TTHEME_HELP_BOX=off`, or **Help** in
  `alt+c`, turns it off.

## This Tab, New Tabs and the Default

`enter` on a palette asks where it goes. **Default** makes it the palette new tabs
open with, in every terminal you wired; **This tab** uses it in this tab alone.
`esc` leaves Preview and puts the tab back the way it was. When you know the
name, skip Preview:

```sh
ttheme use hatsune-miku          # this tab only
ttheme use ttheme-project@ttheme/vocaloid/hatsune-miku   # by its full name, when two marketplaces have a hatsune-miku
ttheme default hatsune-miku      # the default for new tabs
```

- A tab only ever changes its own colors, so a palette you used there stays
  until you change it. A new default reaches open tabs where you never used a
  palette by hand at once.
- Set `TTHEME_TAB_PALETTE` to `seq` (in `ttheme config`, or `alt+c` in `ttheme`)
  and each new tab takes the next palette: work by work, each work's characters
  in the order of its cast, then the originals. `off`, the default, keeps new
  tabs on the default palette.
- `ttheme off` gives every tab the terminal's own colors and keeps everything
  installed; `ttheme on` uses the default again. Pins and rotating new tabs rest
  while it is off.
- A change made in one tab reaches every other tab that sits idle at its prompt
  at once. A tab busy with a program catches up at its next prompt.

## Light, Dark and Auto

Every palette comes in a light and a dark mode, and one setting picks the mode
all of them show in.

```sh
ttheme light   # dark text on a light background
ttheme dark    # light text on a dark background
ttheme auto    # the system's appearance, followed as it changes
```

A switch changes every open tab in every terminal you wired, and moves each
palette's pictures to the new mode. `alt+c` in `ttheme` has the same setting as
its **Mode** row. `auto` is offered where something tells ttheme about the
system's appearance: a wired Ghostty, iTerm2, kitty, WezTerm or Contour, or on
Linux the desktop's portal, which GNOME, KDE and darkman provide, whatever the
terminal. Once one of them hears a change, every terminal you wired switches
with it. A first `init` where one of them is there starts on `auto`.

The built-in palettes carry both modes, and a marketplace palette made in one
mode gets the other made for it. Your tuning belongs to the mode it was made in,
and keeps it: a dark palette's background stays darker than its text. For a
light background, switch to `light`.

## Pin a Folder or an ssh Host

A pin gives a folder, or an ssh host, its own palette. A tab shows it while it
is there and puts back what it showed before when it leaves.

```pins default="ttheme-project@ttheme/vocaloid/hatsune-miku"
~/work/**     ttheme-project@ttheme/lucky-star/izumi-konata
~/work/site   ttheme-project@ttheme/bocchi-the-rock/kita-ikuyo
ssh:*.prod    ttheme-project@ttheme/bocchi-the-rock/gotoh-hitori

cd ~/work
cd api/v2
cd ~
cd ~/work/site
ssh db.prod
exit
```

```sh
ttheme pin              # this folder
ttheme pin ~/work/site  # another folder, without going there
ttheme pin ssh:teal     # one host
ttheme pin 'ssh:*.prod' # every host ending in .prod
```

`ttheme pin` opens the palette list with the panel beside it; `tab` shows every pin
you have, with the samples a `⇧←` `⇧→` away. Pick a palette with `enter`, then choose how far
the pin reaches with `←` `→`:

| Reach | Covers |
|---|---|
| **This directory** | the folder alone; a folder below it keeps whatever covers it |
| **And below** | the folder and everything under it, except a folder with a pin of its own |
| **Repository** | the whole git repository you are in, from its root down |

The nearest pin above a folder wins, and a palette you used in the tab by hand
between a `cd` in and out stays. An ssh pin shows from the moment you run
`ssh teal` until the prompt comes back. The host is the name you type after
`ssh`, so a `Host` from `~/.ssh/config` works as it is, and a host's own pin
beats a pattern. Only a session counts: `scp`, `rsync`, `git` and an `ssh` in a
script leave the tab alone. In Ghostty, `ghostty +ssh teal` counts too, and so
does `ssh teal` under the alias Ghostty suggests, `alias ssh='ghostty +ssh --'`.

```sh
ttheme pins             # every pin as a tree, in its palette's colors
ttheme unpin            # this folder's pin, or choose which
ttheme unpin ssh:teal
```

A pin can carry one of the palette's pictures instead of the one the palette
shows everywhere else. In `ttheme pin`, move along the panel's **Pictures** row
with `,` and `.` before `enter`: the pin keeps the picture you land on, and `s`
there keeps it for the pin rather than making it the palette's picture. In
Konsole and Terminal.app a newly pinned picture shows once the app restarts. A
pin whose picture you delete shows the palette's own picture.

Pins live in `~/.config/ttheme/pins`, one per line, and the file is yours to edit
(`~/work/**  ttheme-project@ttheme/lucky-star/izumi-konata`, where `path/**` covers everything below the path).
A pinned picture follows the palette after a colon, by the key ttheme gave it
when it was installed (`~/art/**  ttheme-project@ttheme/lucky-star/izumi-konata:danbooru_1234`).

## Pictures

A palette can carry a picture of its character behind your text. ttheme ships
none: you pick them, and they are kept faint enough that your text stays
readable.
[Terminal Support](../reference/terminals.md) says which terminals draw them.

In `ttheme`, the panel beside the list belongs to the palette under the cursor, and
`→` moves into it. The **Pictures** row holds the palette's pictures; `enter` on an empty frame opens
**find**, and `f` does from anywhere in the panel.

- **find** searches danbooru, konachan, yande.re and zerochan and lays the posts
  out as a grid of thumbnails. `tab` moves between all and each site, `c` narrows
  to cutouts, `/` edits the search (or takes a post's link or number) and `s`
  opens the filters. It lists only posts rated safe by default, and shows each
  post's number and artist. It is not offered in Terminal.app or inside tmux.
  danbooru needs your danbooru user number. Until find has it, danbooru's tab
  carries a `!`, and opening it asks for the number or your profile's address.
  zerochan asks for your
  username. **Danbooru id** and **Zerochan name** in the filters (`a`) hold
  both, and each site is sent only its own.
- `enter` on a thumbnail shows the window the way the picture will look. `x`
  switches between the cut-out and the whole picture (on macOS `>=14`, cut on
  your Mac with nothing uploaded), `c` draws
  it in its original colors or tinted in one color of the palette, and `t` opens the
  tuning. `enter` installs it with the artist and the artwork's page.
- Drop a picture file on the window while find is open, or paste one: a file, its
  path, a link, or a screenshot with `ctrl+v`. PNG and JPEG work everywhere.

A picture that stands on its own, cut out or already transparent, gets a white
edge like a sticker. **Sticker** in `alt+c` or `TTHEME_BG_STICKER=off` leaves the
edge as it was cut.

The panel tunes a picture row by row with `←` `→`: **Colors**, **Size** (up to
**fill**), **Position** (nine anchors, `1`–`9`) and **Opacity**. `=` resets a row
and `+` every row, `space` hides the picture, `s` saves and `esc` drops what you
changed since the last save. Opacity starts at the highest value at which the
palette's text still passes the contrast checks; the panel lets you raise it
further.

A palette keeps every picture you install on it. `,` and `.` move along the
Pictures row, `s` makes the one you land on the palette's picture, and `D`
removes it, files and all. `y` copies a line that credits the artist, ready to
paste beside a screenshot.
[Configuration](../cli/configuration.md) lists `TTHEME_BG_COLORS`, `TTHEME_BG_STICKER`, `TTHEME_BG_BLUR`
and every `TTHEME_FIND_*` filter.

To add palettes from other marketplaces and keep them up to date, see
[Marketplaces](marketplaces.md).
