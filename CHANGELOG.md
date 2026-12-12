# Changelog

## Unreleased

- A pin can carry one of its palette's pictures. In `ttheme pin`, move to a picture on the panel's Pictures row with `,` and `.` (and `s`, which in `ttheme pin` keeps the picture for the pin) before you press `enter`: the folder or host then shows that picture, while the palette keeps its own everywhere else, so two folders can wear the same palette with different pictures. `ttheme pins` and `ttheme unpin` name the picture beside the palette. Before, a pin named only a palette and always showed the picture the palette had. In Konsole and Terminal.app a newly pinned picture shows once the app restarts, and a pin whose picture you delete shows its palette's own picture again.
- In Warp, a palette whose theme file for the mode you are in is missing no longer leaves `theme = ` empty in `settings.toml`. Warp refused that file and stopped taking palettes, and the theme ttheme keeps for `ttheme off` was lost with it. Now the theme stays as it was.
- A tuning can no longer turn a palette into its other mode. Before, a dark palette tuned to a light background was filed as a second light one: in Warp the tab kept going back to an older copy of the palette without its picture, and other terminals showed the palette's light mode instead of your tuning. The editor now refuses to save such a tuning and says to switch to `light`, and a tuning like that saved before is not worn.

## 1.2.125

- On ttheme.dev, the landing ends with two new parts before its footer. Special thanks is set like an anime's ending credits: James Brooks, who handed over the name `ttheme` on npm, everyone who has contributed, and you. Under it, a terminal window sums ttheme up the way a fetch tool would: the mark, a few facts, the palette's sixteen colors and a prompt where `npx ttheme init` types itself in when you point at it, or by itself on a touch screen.
- A palette's picture no longer jumps when ttheme's own copy of it gives way to your terminal's. In Ghostty, preview leaves the picture the tab already shows alone, so switching between preview and Browse or leaving preview keeps it still, and a copy of another palette's picture sits where Ghostty would put it: its padding is now read through every file your config pulls in with `config-file`, and the half cell it used to add is gone. find lays its try-on across Ghostty's whole window, padding included, and installs a picture shaped to that window. In kitty a copy takes the size kitty gives the picture, in iTerm2 it keeps to the middle as iTerm2's own fill does, and WezTerm's preview fits a picture to the window the way WezTerm does. Before, a copy could sit up to about a cell off, or in kitty and iTerm2 at another size or place, and moved when the terminal's own picture took over.
- A built-in palette no longer has to pass every contrast check to ship. The checks are advice for it as for any other palette: `ttheme check` and Browse show its numbers.
- The built-in palettes now come from a marketplace of their own on GitHub, `ttheme-project/marketplace`, so a new or changed palette reaches you without waiting for a ttheme release. It updates on its own once a day, which its row in Browse turns off, and an installed palette keeps its colors until you take its update, `⇡` in Browse, as a palette from any other marketplace does. A first `init` still needs no network: it reads the copy ttheme carries until the first update. Updating moves your palettes, default, pins, tuning and pictures to the new names once, from every marketplace you have, and the `upstream.palette` of a palette in your own local marketplace with them.
- A palette's full name now names the work it is of: `ttheme-project@ttheme/evangelion/ayanami-rei` for the built-in Rei, `alice@pastel/evangelion/ayanami-rei` for the one in alice's marketplace. A palette of no work keeps the short form, `alice@pastel/dusk`. The built-in marketplace is `ttheme-project@ttheme` now, and `ttheme/<palette>` names no palette. One marketplace can hold two characters of the same name from different works. A name typed alone still works where only one palette has it. A marketplace whose `upstream.palette` names a `ttheme/…` palette needs the new name to keep following it.
- The built-in palettes are now all of characters. The eleven of a place, a thing or an idea are gone: `yofukashi`, `nightcity`, `glitch`, `eva-01`, `magi`, `hinamizawa`, `velvet`, `rokkenjima`, `determination`, `valhalla` and `kumori`. The update takes one you installed off your list, and if it was your default, your first other palette takes its place.
- On ttheme.dev, every palette in a list shows as the ttheme mark in its own colors, the same picture as the browser tab, so all three of its signature colors can be seen. Before, the middle of its three dots disappeared into its background. A palette's sixteen ANSI colors sit in two rows, normal over bright. A tab's or a character's marker is a small mark that smiles on the one in use. Each color in the builder and in a palette's Colors carries its contrast check in a notch at its corner, and the builder's color picker moves a handle shaped like a cursor and filled with the color, away from a hollow one where it started. When one of them changes, in the builder or as a demo plays, it turns over in place: a check fades from × to ✓ and a mark or a strip moves to its new colors, where before it was drawn again at once.
- A first `init` ends with a short welcome in the tab it runs in: up to two of the other palettes you installed, picked at random, come in as tab cards (with only one palette, its other mode does), the mark takes the front card's colors, and your default palette's card comes last and spreads out just before the tab wears it, about 2 seconds in all. Any key skips to the end. It plays once, on a first install where the tab takes the default palette, and never under `NO_COLOR`, `NO_MOTION=1` or `REDUCE_MOTION=1`, inside tmux or screen, or in a window narrower than 64 columns or shorter than 12 rows.
- On ttheme.dev, a work's page and a marketplace's pages now live under Browse, beside the lists that lead to them: `/browse/works/<work>`, `/browse/marketplaces/<marketplace>` and `/browse/marketplaces/<marketplace>/<palette>`. The old `/works/…` and `/marketplace/…` addresses no longer open a page, so a bookmark to one needs the new address.

## 1.2.124

- Most of what `init`, `update`, `uninstall` and the other commands print, the help text, the messages in a tab and the lines on the TUI screens, now read the same way: a label and one short sentence, with a comma where a dash used to join two clauses, and one word for each thing. Every terminal tells you what to do after an install in the same words, `Restart Ghostty` or `Reloads its config by itself`, in one label column. What the lines say is unchanged.

## 1.2.123

- Konsole 26.08.3 and later change a tab's palette again. That release stopped taking a color scheme from the shell, so `ttheme use`, `default`, `off`, pins and pictures left the tab as it was; now ttheme switches the tab to the palette's `ttheme:` profile over D-Bus and paints its background, text and cursor. `init` adds one more profile, `ttheme: own`, which `ttheme off` switches to. Konsole reads its profiles only when it starts, so a palette added, a mode switched or a picture changed while it runs gets its ANSI colors and picture once it restarts, and a hover in preview shows only the background, text and cursor. Older Konsole works as before.

## 1.2.122

- `init` and `ttheme wire` list the terminals in the order the site does. The site's description names them in that order too.
- ttheme wires foot 1.26 and later: `init` adds a block that includes your default palette at the end of `foot.ini`, so a new window opens on it, in both of foot's color themes. `ttheme default` and a switch between light and dark reach every open window, and `ttheme off` gives a window that opened on ttheme's palette your own foot colors back. A `foot --server` reads its config once, so its new windows open on the palette it started with and the shell repaints them, until it restarts. Before, foot's tabs changed through the shell only, and new windows opened in foot's own colors.
- On Linux, `auto` follows the desktop's light or dark setting through its portal, which GNOME, KDE and darkman provide, in every terminal: one small process per login listens for the change, and a first `init` starts on `auto` where the portal names light or dark. Before, `auto` was offered only beside a wired Ghostty, kitty, WezTerm or Contour.
- The site lists foot among the terminals, with its logo, which the Credits page credits to Lennard Hofmann under CC BY-SA 4.0.
- Leaving init's or share's palette list, or Browse opened on its own, gives a tab that never had a palette the terminal's own colors back through its resets, and in Terminal.app and Konsole, which ignore those, through the colors they reported. Before, it wrote back the colors the terminal reported everywhere, which in foot turned the cursor and the selection black where its theme sets neither.
- The docs' How to Use ttheme page covers the basics (trying palettes on, tabs and the default, light and dark, pins and pictures), and adding and updating palettes has a page of its own, Marketplaces. The notes on what `init` changes, uninstalling and what to do when something goes wrong left the docs.
- The docs' Terminal Support page is one table of what each terminal shows, a palette and a picture, with a note on each one it shows only in part. The docs leave out how ttheme works inside: what you run, what it does and what a terminal cannot do stay.

## 1.2.121

- `ttheme update` installs a newer ttheme only when the registry holds a build provenance for it, as the daily background install already did, and ttheme no longer tells you to update to a release without one. Before, `ttheme update` installed it, and the notice asked for it every day.
- A tinted picture of a palette installed from a marketplace takes the tint this ttheme draws, not the one of the version that installed the palette.
- ttheme works in Rex: `ttheme use`, pins and the bare `ttheme` change a Rex tab as in any other terminal, the tab follows focus, and its palette stays when Rex switches its own theme or appearance. Rex keeps its theme in its own settings, so a new tab opens in Rex's theme; import a palette's Ghostty theme in Rex to open new tabs on it.
- ttheme works in Orca: `init` gives Orca a plugin whose terminal theme `ttheme` is your default palette and adds it to Orca's development folders, so once you pick `ttheme` in Orca's settings a new tab opens on the default, and `ttheme default` and a switch between light and dark reach every tab. `ttheme use`, pins and the bare `ttheme` change a tab as in any other terminal, the tab follows focus, and a tab using another palette gets it back after Orca changes its theme, though a tab hidden at that moment can show the default palette until its next command. While ttheme is off, Orca keeps the last default until you pick another theme there.
- `init` run in Rex or foot installs without asking for a terminal to wire, since neither keeps its colors in a file ttheme could write. Before, it stopped until you picked another terminal.
- A first `init --yes` in Ghostty, iTerm2, kitty, WezTerm or Contour sets the mode to `auto`, so the palettes follow the system's light or dark appearance, as a first `init` that asks already starts on. Before, it left them in dark mode.
- In a terminal ttheme did not wire, a tab in a pinned folder puts its pin's palette back on once `ttheme on` reaches it, instead of staying in the terminal's own colors until you change folders.

## 1.2.120

- `ttheme update` fetches the base schemes that `palette make` ranks as one archive instead of a thousand separate files, so a slow moment on GitHub's side no longer holds the update up. It also gets all of them now: about a fifth, every one named after Solarized Dark Higher Contrast in alphabetical order, were missing.

## 1.2.119

- Search in Browse and the work notes in `palette` keep names.ttheme.dev's name index in `~/.cache/ttheme/names` and check it once a day, so a search in a newly opened Browse no longer waits for the index's table of contents first: about 20 ms instead of 130 on a fast connection.
## 1.2.118

- Searching for works in Browse and the work notes in `palette` work again: names.ttheme.dev now serves its name index in a new format that 1.2.117 and before cannot read, so they found no works.
- Opening the site's landing page from outside the site wipes its colored field in from the right edge, as a change of palette does.
- The site's landing page draws its character sooner on a slow connection: the picture is AVIF, about 60% of the bytes it was, and a phone that needs a little more than the smaller size gets one between the two instead of the largest.
- The site loads a work's key art at the size it is drawn where the picture's host makes smaller copies (TMDB, IGDB and Bangumi), so the header's menus no longer fetch a full-size picture for each small tile.
- Each docs page on the site has a Markdown copy for AI assistants at its address plus `.md`, such as ttheme.dev/docs/guide/use.md, and ttheme.dev/llms.txt lists them all.
- A paste that reaches a text field's 1,024-character limit no longer cuts an emoji such as a family or a flag in half: the field counts characters as you see them. find's account field takes a paste the same way.

## 1.2.117

- `~/.config/ttheme` now holds only what you chose: your settings, your installed palettes, tunings, pins and own palettes, so it can go into your dotfiles as it is. The command, your pictures and the files made for your shell and terminals move to `~/.local/share/ttheme`, what this Mac remembers to `~/.local/state/ttheme`, and the marketplaces and the list of works to `~/.cache/ttheme`, each under its `XDG_*` variable when you set it. The next `init` moves them and points your shell's line at the new folder. An update from 1.2.116 or before ends with "unreadable after the update" once, though the update went through: the older version looks for itself where it no longer is. Tabs left open from before the move may show an error until they close.
- Trying a picture on in find shows it at once: its preview stands in, drawn as the picture will be, until the picture itself is ready. A picture with no transparency is tried on from the site's smaller copy, which comes in a fraction of the time, and installs from the full file, which find fetches meanwhile.
- Leaving find with esc goes straight back to Preview's picture panel or the palette editor, with no blank screen in between. Before, the screen stayed empty until find had let go of the sites it was still connecting to, up to half a second.
- Without your danbooru user number, find's danbooru tab carries a `!` and asks for it each time you open the tab. `ttheme palette consensus` and `ttheme info` name the missing setting instead of saying to try again in a minute.

## 1.2.116

- ttheme's repository moved to [github.com/ttheme-project/ttheme](https://github.com/ttheme-project/ttheme), next to aninames. Links to the old address still lead there.

## 1.2.115

- ttheme is on npm as `ttheme` now: `npx ttheme@latest init`, and `bunx ttheme@latest init`. A ttheme you have already installed follows to the new name by its own update, and the commands it printed before with `@kecan0406/ttheme` keep working. A fish function written before this still counts as ttheme's own for `init` and `uninstall`.
- Security: ttheme now installs by itself only the release npm calls `latest`, once that one has been out for a day. Before, it took the newest release a day old at or below `latest`, so a release that was withdrawn by moving `latest` back would have installed itself as soon as the fix after it was published, until the fix was a day old.
- `ttheme find` no longer makes a link of a picture's source address with a user part before its host, in the panel's Source row or on the key that opens it. 1.2.114 fixed this for the credits Preview shows and left find's own panel as it was.
- A pinned directory's name is shown without its control characters by `ttheme pin`, `unpin` and Preview, where only `ttheme pins` left them out, and `ttheme pin` refuses a directory whose name holds one: a line break in the name added a pin of its own to the pins file.
- A marketplace whose entry in Browse's search list would be over 1 MB is left out of the list, as one with more than 300 palettes and works is. Before, a few repositories with tens of thousands of characters in a work file could grow the list past what ttheme reads, and search then failed for everyone.

## 1.2.114

- Security: in iTerm2, Warp and Terminal.app, what the terminal answered when asked for its cell or window size went into arithmetic unchecked, so an answer made to hold a command could run it as the bare `ttheme` opened, as `ttheme share` ran or, in Terminal.app, as a shell started. It took something able to put text in the terminal's input at that moment, a paste or a terminal that sends text back. The answers are now read only as numbers. kitty, Konsole, WezTerm and Ghostty were not affected.
- ttheme now installs by itself only a release that has been out for a day and that npm holds a build provenance for, and never one past the release npm calls `latest`. Before, a tab already waiting for an update took whatever was newest at its next daily check, however new. `ttheme update` still installs the newest at once.
- A request find follows to another site's host no longer carries your danbooru user number or zerochan username: they go to their own site only.
- In WezTerm and kitty, text printed in a tab can no longer make the window show a picture from outside ttheme's folders.
- `ttheme palette measure` refuses a scratch folder in the temp folder that is someone else's or a link. On a computer shared with other users, one of them could have used it to have a fetched picture written over a file of yours.
- find no longer makes a link of a source address with a user part before its host, which the screen showed as if it were the host.
- `ttheme info` now says only that `TTHEME_FIND_HIDE_TAGS` and `TTHEME_FIND_HOSTS` are set, never what they hold.

## 1.2.113

- After an update, the first `ttheme` prints `Updated to <version>` and a link to what changed as you quit it, in place of the `alt+u notes` key.

## 1.2.112

- ttheme now updates itself. A day after it first sees a newer release, it installs the newest one in the background and changes nothing you set: settings, palettes, pins and pictures stay as they are. A tab that was already open keeps its version and says once `ttheme 1.2.112 is installed — new tabs run it`; `exec zsh` or a new tab runs the new one. The first `ttheme` after an update shows `alt+u notes`, which opens what changed. `TTHEME_AUTO_UPDATE=off` turns it off, and `ttheme update` still updates at once.
- The command now lives in `~/.config/ttheme/versions/`, one folder per release, with `current` pointing at the one in use.
- An update no longer writes the settings a release adds into `config.zsh`. Such a setting keeps its default until you add it, and the Configuration page lists every one.

## 1.2.111

- find's danbooru tab works again once it has your danbooru user number. Since late October danbooru answers only requests that carry one, and the tab said `danbooru is behind a Cloudflare challenge`. Now a dialog asks for it the first time the tab is refused: it links your profile, takes the number or the profile's address typed or pasted (`⌘V`, or `ctrl+v` with the focus anywhere in it), and searches again once you save. `esc` closes it for the session, and `a` then opens the filters at **Danbooru id** (`TTHEME_FIND_DANBOORU_USER`).
- **Zerochan name** (`TTHEME_FIND_ZEROCHAN_USER`) sends your zerochan username with find's requests there, as zerochan asks. Each site gets only its own, and `ttheme info` shows that one is set, never what it is.

## 1.2.110

- In Preview's editor, a background that could not be saved now says `Could not save the background of` and the palette's name. Before, the bar said `Saved` and the change was gone.
- A palette edited or reset from Preview inside a pinned directory now leaves with the directory: `cd` out puts back what the tab showed before the pin. Before, the pin's palette stayed on.
- In Preview's editor, the wheel no longer moves the rows behind the apply question, any key but `enter` drops an armed `Reset? enter again`, and a button let go outside the window no longer stops rows from lighting under the pointer until the next press.
- In Terminal.app, Preview stays as quick after it comes back from Browse, `ttheme find` or the palette editor as it was before. Before, every palette you moved onto after that started `osascript` again.
- In Ghostty, a shell that started while Ghostty was marked as unable to name its front tab follows the front tab again once the mark runs out or is removed. Before, that shell never did until it was restarted.
- A shell that ends at its prompt, with `ctrl+d`, now turns focus reporting off as it goes. Before, the program it was started from could get `^[[I` and `^[[O` typed into it whenever the window gained or lost focus.
- In iTerm2 under `auto`, a mode switch that was killed midway no longer makes every later appearance report read as part of a switch still running.
- In the site's builder, one drag on the color plane is one step of undo, where letting go right after a move could make two, and `esc` or a pointer the browser takes away ends the drag.
- In the builder, Cancel after starting a blank palette over another blank goes back to the palette you had open, a seed you move is kept like any other change, and a blank you cancel no longer stays in your drafts.
- In the builder, a draft the browser refused to store now says `was not kept in this browser` and your other drafts stay listed. Before, it read as a browser that keeps no drafts and the list went empty.
- The site's header search now opens to say the works did not load when their list fails, and its field folds back when you tab out of it. A header menu also opens on time while the pointer moves between its label and its arrow.
- On a docs page, the contents list follows the page again when you drag the scrollbar after jumping to a heading.
- On a docs page, the contents list marks the right heading after the page jumps a long way at once, as a find in the browser or a click in the scrollbar's track does. Before, it kept the heading it had marked before the jump.
- In the palette editor, `esc` out of a tune puts back the links between a color and its bright one that the tune changed, and `u` takes back a link you switched. Before, the colors went back and the links stayed as the tune left them.
- In the palette editor, a click or the wheel no longer reaches the colors under the Export or Import menu, and a double click on a color no longer answers the Save changes question.
- In the palette editor, with the compare with where you started on while you inspect the sample, `esc` leaves the compare first, as the bar says.
- The palette editor no longer holds your keys for up to a second after it opens in a terminal that does not report its cell size.
- In Browse, a marketplace picked in Search after you left the Add marketplace form no longer leaves the arrow keys moving a panel that is not on screen.
- In Browse, `ctrl+c` on the review of your changes now shows the question it asks, and a name lookup that failed in Search stops showing once you change what you typed.
- In `ttheme find`, `esc` out of the tag field now drops the suggestion you had picked. Before, opening the field again and pressing `enter` searched for it.
- Leaving `ttheme find` right after `enter` on a picture that is still being drawn no longer loses that install: find waits for it as it does for the others.
- In `ttheme find`'s try view, `Preparing…` no longer stays on the foot after its picture is gone, a picture that failed keeps its reason beside `enter try again`, and a tuning you change while a picture first appears is drawn.
- In `ttheme find`, an opaque picture that has a transparent copy folded into it now switches to that copy when you try it. Before, the first try showed nothing.
- In `ttheme find`, switching site tabs during a search no longer leaves a tab whose loader never ends, and no longer drops or skips posts.
- In `ttheme find`, a picture dropped on the window while the settings are open or find is closing is ignored, as a paste is, and clipboard text taken in the try view no longer opens a tag field you cannot see.
- In Warp, `ttheme off` gives your own theme back even when an earlier `off` was cut short or could not write the settings. Before, the theme you had was forgotten and Warp was left on `dark`.
- In Warp, a palette without a picture that this run just made is no longer named in the settings before Warp has had time to read its file.
- A picture that cannot be drawn again, such as one with no original kept, is reported once. Before, every `ttheme update` and every `init` reported it again.
- An `images.json` that does not read is moved away as before, and the one built in its place now has every picture of every palette, with its original and its colors. Before, it kept only the picture each palette showed and could not draw any of them again.
- Setting ttheme up again with a terminal or an agent skill left out now takes ttheme out of that terminal's config, gives it its own default profile back and removes the skill, and the plan lists each step. Before, they stayed wired.
- `ttheme add` on a palette you already have fetches the pictures it lists that could not be fetched before.
- `ttheme on` and `ttheme off` typed when ttheme is already on or off now put the terminal's default profile right, which finishes a switch that was cut short, and removing a marketplace that held your default palette moves the default profile too.
- The list of works is asked for again an hour after a failure, as a marketplace is. Before, a copy that failed to update waited a day, and a list that had never arrived was asked for by every command that checks for updates.
- A drawing left behind by an install or a redraw that was cut short, one no picture names any more, is removed a day later, the next time its palette's pictures are saved. Before, nothing removed it.
- A release check whose helper died is tried again after an hour, not a day.
- `ttheme update` stops when the update leaves a version it did not ask for installed. Before, the old version went on to write its own files over the new one's.
- `ttheme share` finishes a push, or the description and topic on GitHub, that failed the last time, where it used to find nothing to do.
- Cancelling the palette editor puts back the picture that was showing. Before, it could leave another one of the palette's pictures up.
- `ttheme palette make --dry-run` no longer asks to make a marketplace when you have none.
- Uninstalling in WezTerm takes ttheme out of `~/.wezterm.lua` too, and no longer empties a config that held only the starting lines before ttheme.

## 1.2.109

- A preview that ends without cleaning up after itself, its tab closed or its shell killed while it is open, no longer leaves its short-lived files in the terminal's folder for good. The next change ttheme makes now removes Warp's `ttheme-….view-….yaml` themes, with the picture only such a theme named, and Konsole's `ttheme-view.….colorscheme` schemes, once the process that made them is gone and Warp's settings name another theme. Before, only the preview that made one ever removed it.

## 1.2.108

- In Warp, switching from Browse to Preview with `tab` no longer lets the palette you had just moved onto go on a moment after the switch, and Browse takes away the short-lived theme files it made for the palettes it showed. Before, the look still landed after Preview had taken the tab, and every switch after a hover left a `ttheme-….view-….yaml` file in Warp's themes folder.
- The palette list of `ttheme init` and `ttheme share` now puts the tab's look back when its window closes or the process is told to stop while it is open. Before, the look of the palette under the cursor stayed on, and in Warp it stayed as the theme.
- A picture put in again, the same post from `ttheme find` or from an update, keeps the one it replaces until the new one is written and recorded. Before, the old picture's files were deleted first, so an install that failed or was cut short left the palette naming a picture that was gone.
- In `ttheme find`'s try view, a full-size picture stops downloading once you have moved two pictures on from it, and every one stops when you leave the view. The picture shown and the one on each side of it keep coming. Before, each picture you paused on downloaded to its end, so a quick pass over six had six downloads running at once.
- The helper that follows the front tab in Ghostty and in Warp no longer stays in the folder of the tab that started it. Before, it kept that folder in use for as long as the terminal stayed open, which can keep a disk from ejecting.

## 1.2.107

- In Ghostty, a tab that is running a program takes its own picture sooner after you switch to it with a click or with a shortcut that holds ⌃, ⌥ or ⌘: ttheme now looks the moment macOS reports the click or the key. Before, it looked every 50 to 150 ms, and the previous tab's picture stayed up for as long as that took.
- The helper that follows Ghostty's front tab no longer grows in memory. Before, it kept every window list it asked macOS for, for as long as Ghostty stayed open.

## 1.2.106

- A first search in Browse answers sooner: what it ranks by now comes with the names it finds, in one round of requests where it took two or three, and it reads about a third fewer files. Before, it read each work's own record to put a series' works together.

## 1.2.105

- The release line at the right end of the bare `ttheme`'s key bar is now one badge that stays where it is: `v1.2.104` in gray with a spinner while a check runs, green with `✓` when it is the latest, red with `✗` when the check failed, and the new version in yellow with `⇡` beside `alt+u update`. Before, the line changed length with each state and pushed `esc cancel` sideways when a check ended. The bar no longer shows `esc cancel` or `esc clear` there; the key still works.

## 1.2.104

- In the palette editor, a window that became too small to draw it now takes keys for the size it has. Before, the keys still acted on the larger layout it was last drawn in.
- The search hint's `decode` and `glitch` effects now change only as the effect steps. Before, moving the pointer over Browse while the hint played scrambled it again.

## 1.2.103

- In Terminal.app, a picture saved in Preview right after it was tuned could vanish from the tabs showing its palette: the save and a picture still being tried on wrote the same file at once. A save now waits for the picture being drawn, and no other is drawn until the save ends.

## 1.2.102

- `ttheme find` no longer stops on a picture site that goes quiet. Before, one preview that never arrived could leave the grid empty for minutes; now find waits for a site's previews only while they keep coming, and after five quiet seconds shows the pictures it has, ranking the late ones without their colors. A site that sends nothing in that time is named in the foot (`danbooru is slow to send previews`), and find stops waiting on it until one of its previews arrives.
- In `ttheme find`, a picture whose preview could not be fetched now says `No preview` on its tile instead of staying blank, and is fetched once more when its site next sends a picture.
- A picture download that sends nothing for twenty seconds, in `ttheme find` or while `ttheme add` brings a palette's pictures, now ends with `no answer in time` instead of waiting for minutes. In find's try view, `enter` then fetches the picture again.
- In `ttheme find`, a site's failure no longer names the site twice (`danbooru: danbooru is behind a Cloudflare challenge`), and one from yande.re is no longer cut short at the dot in its name.
- In `ttheme find`, the tags, artist links and suggestions borrowed from danbooru no longer hold up the other sites: they are skipped while danbooru asks to slow down or sits behind a Cloudflare challenge, instead of making every site's first page wait.
- In Preview, a key bar too long for the window now gives up its keys the way Browse's and the editor's do: `enter` always stays, and a key that was dropped comes back when the room left can hold it. Before, Preview kept only `? keys` in a narrow window and never brought a key back.

## 1.2.101

- The ttheme-palette skill no longer runs `ttheme check` before it makes a palette: `ttheme palette make` now marks each palette that would write over one of the same name in your marketplace (`replaces`), and the skill asks you then. The skill needs this ttheme, and asks you to update ttheme when it is older; update the skill the way you added it.

## 1.2.99

- Moving quickly between pictures in `ttheme find` is faster: the neighbors drawn ahead no longer hold up the picture you moved to. Browse also stays responsive while a palette's pictures are installed.
- Installing a picture in `ttheme find` no longer holds the screen: the pictures you pick wait in a queue, marked on their tiles and counted in the foot, while you keep browsing and trying others on.
- In `ttheme find`, the tuning panel now stands beside the picture as soon as you try one on, in windows of at least 116 columns, so `t` is gone: `↑` `↓` move from the picture to colors, size, position and opacity, `←` `→` change them, and `enter` installs from any row.
- In `ttheme find`, the panel's list of pictures now reads like Preview's: at most three framed thumbnails around the one you are on, and `,` `.` to choose a picture from any row. A spinner runs around the current picture's frame while it loads, while `x` or `c` draws it again, and in Preview while its colors change.
- In `ttheme find`, ctrl+c with pictures in the queue now waits for them to install, and a second ctrl+c leaves at once.
- In Preview, changing a picture's colors, removing a picture, saving a picture, resetting a palette's colors and changing the mode, blur or sticker edge no longer hold the screen: you can keep moving while ttheme works behind. The colors you pick show as chosen at once.

## 1.2.98

- Seven Chainsaw Man palettes join the built-in ones: Denji, Power, Makima, Hayakawa Aki, Higashiyama Kobeni, Reze and Himeno.

## 1.2.97

- `ttheme help <command>` now links to the command on the docs' new CLI pages, at ttheme.dev/docs/cli/commands, beside Configuration and Environment variables.

## 1.2.96

- In Warp, moving onto a palette with pictures in Preview's list is faster: each picture's thumbnail is now kept beside it in the form Warp is sent, so the shell no longer starts a process for every thumbnail. The update writes it for the pictures you already have.

## 1.2.95

- Preview now shows the panel of the palette under the cursor beside the list, its pictures, colors and Apply, so you can see and change them while you look: `→` or a click moves into it. `tab` shows the sample full screen instead, where `↑` `↓` move between palettes and `⇧←` `⇧→` switch the scene. The panel needs 86 columns; a narrower window lists the palettes alone, and `→` still opens the panel full screen. In `ttheme pin`, your pins are a `tab` away too.

## 1.2.94

- What a click would act on now lights up under the pointer in Preview, Browse, the palette editor and the picture search, down to the search's pictures and the tabs and text of the editor's mock terminal, and a press shows on the thing pressed until you let go. The sample's tabs in Preview and the key beside the bare `ttheme`'s tabs now take a click too. In terminals that allow it the pointer turns into a hand there. A key puts the highlight out until the pointer moves again, and `TTHEME_MOUSE=off` turns it off with the rest of the mouse; over ssh only the press shows.

## 1.2.93

- With the mode on `auto`, a tab that heard the system's appearance just as the palettes changed could keep a shell using a whole CPU core, even after the tab closed, and no tab followed the appearance while that tab stayed open. Background jobs no longer touch the terminal.

## 1.2.92

- A Help box keeps the keys no bar names on screen in Preview, Browse and the picture preview, and in the edit panel and the palette editor where the window is tall enough; the picture search names its own on the line above the key bar. Preview showed its keys only until the first key press, and the others only behind `?`, which still lists every key. `TTHEME_HELP_BOX=off`, or **Help** in `alt+c`, turns them off.
- Preview's sample, settings and pin choices now sit in boxes as tall as what they hold, as the edit panel's do.
- `?` in Preview's settings lists the keys of the settings; it listed the keys of the palette list.
- `a` in the picture search opens the advanced filters, as its help and tips say; it did nothing.

## 1.2.91

- A background picture that stands on its own now gets a white edge like a sticker, with hair and other thin ends drawn finer, and at the full size a top, right or bottom side the picture itself cuts off runs off the window instead of showing a straight edge. Your pictures are drawn again once. `TTHEME_BG_STICKER=off`, or **Sticker** in `alt+c`, leaves the edge as it was cut.
- On a light palette a new picture in its own colors opens as faint as its darkest colors need; it used to open fully opaque and cover the text.

## 1.2.90

- A new tab starts a little sooner: it reads only what a tab needs, and the rest waits until a `ttheme` command or a completion asks for it.
- The first tab after a change to your palettes no longer pauses to compile ttheme's shell files: `init`, `ttheme update` and every change compile them as they write them.

## 1.2.89

- ttheme keeps nothing in `~/.cache/ttheme` any more: no drawings of your pictures, no copies of booru posts, of the marketplace list or of name lookups. You can delete the folder, which can hold hundreds of megabytes.
- Switching between dark and light no longer draws tinted pictures again: each one keeps its drawing for the other mode beside it.
- Browse's marketplace search and its name lookups ask the network every time, so while offline they say they cannot reach it instead of showing an older list.
- `ttheme palette make` keeps its base schemes in `~/.config/ttheme/schemes.json`, fetched the first time it needs them and again by `ttheme update`.

## 1.2.88

- The list of works and characters now comes from names.ttheme.dev when you install and update, instead of inside the package, so a work added to it reaches you without a new ttheme. Until it has loaded, or with `TTHEME_NAME_LOOKUP=off`, palettes are listed without their works.
- A request for a character from Browse's search now opens in aninames, where works and characters are added, and there is no more request for a palette: `Make one` is how you get one.
- Key hints on a Mac now read `⌥ + u` and `⌃ + r`, where they read `⌥U` and `⌃R`.
- Keys that do the same thing are apart by a slash, as in `? / esc`, in the key bars and in Help.
- Outside a Mac, the Shift keys read `shift+tab`, `shift+enter` and `shift+←→`, where they read `⇧tab`, `⇧enter` and `⇧←→`.
- Clicking `erase` in find's bar now erases.
- `ttheme pin` opens its side panel on a new Pins tab, showing every pin and which one covers this folder, and the step that asks how far a pin reaches now shows every pin too, ssh hosts included.
- Facts on one line now stand two spaces apart on every screen and message, without the middle dot that used to sit between them.
- iTerm2, Konsole and Terminal.app profiles are now named `ttheme: <palette>`, and Warp themes `<palette>, dark`.

## 1.2.87

- The cursor of every built-in palette now reads at 4.5:1 or better on its background, so the letter under a block cursor is easier to read. 98 of the 298 light and dark shades move a little in brightness; their hue stays.
- A palette you make holds its cursor to the same 4.5:1: `ttheme palette make` keeps it there, and the palette editor shows the check on the cursor's row.
- On a network that needs a proxy, the `ttheme` command now sends its requests through `HTTPS_PROXY` and `HTTP_PROXY`, with Node.js 22.21 or newer; every command that uses the network failed there before.
- `ttheme init` and `ttheme uninstall` typed in a shell now name the `npx` command that does them, instead of calling the command unknown.
- `ttheme use` with its output in a pipe or a file now says `ttheme use: needs a terminal`, where it wrote its color codes there.
- Cancelling `init`, `uninstall`, `share`, `edit` or `new` now exits 2, as nothing changed, where they exited 1 or 0, so a script can tell a cancel from a failure.
- `ctrl+z` at one of ttheme's questions no longer leaves the cursor hidden, and `fg` asks the question again, where it ended the command.
- In a narrow window, Browse's questions shorten to `Apply 5?` and `Remove alice@pastel?`, so their `y` and `n` answers stay on the bar.
- `ç` and `©` typed in Preview's filter are now typed once it holds text, where they opened the settings and the group menu as `alt+c` and `alt+g` do on a Mac; with an empty filter they still open them.

## 1.2.86

- In Windows Terminal, `ttheme light`, `ttheme dark` and `ttheme auto` typed in a tab with a palette no longer drop that tab to the default palette.
- `ttheme add` says "1 palette installed" rather than "1 palettes installed".
- The builder's `Slot` tab reads `Color`.
- In Contour, a tab keeps its palette when the system turns dark or light while `ttheme dark` or `ttheme light` is set, where it used to drop to the terminal's own colors until the next command.
- A tag with a quote or a `$` in find's Hide tags no longer breaks config.zsh or runs as a command when a shell starts.
- A marketplace of more than 300 palettes and works no longer shows in Browse's search or on the site, and is still added by its name.
- Search marketplace finds a palette of a marketplace you have not added by its whole name, `bob@neon/glow`.
- Over ssh, enter on Request a palette or Make one in Browse shows the address to open, where it did nothing.
- An update no longer turns a palette into its other mode when you and its upstream each changed its background or foreground; `ttheme edit` picks between them.
- `ttheme update` and `ttheme edit` no longer lose or garble colors in a palette you wrote by hand with single quotes, indented keys or comments in its ANSI list.
- A broken link or an odd file in your marketplace's `sets/` folder no longer stops every command; ttheme skips it and `ttheme marketplace check` names it.
- `ttheme edit` and `ttheme add` no longer break the other palettes in a set you wrote by hand; they say so when they cannot change it in place.
- A damaged PNG now fails with a plain message, and a PNG built to swell in memory is refused.
- A session of find that meets many damaged JPEGs no longer stops showing pictures.
- `ttheme palette make` no longer crashes on an anchors file that names every accent color.
- A marketplace description or a find setting holding `$&` or `$'` goes in as you typed it.
- `ttheme init` and `uninstall` no longer take out lines of your config when one of them happens to mention `# ttheme begin`.
- `ttheme share` says when your tuning has turned a palette into its other mode, instead of printing a link nobody can add.
- Changing what find hides no longer overwrites your hidden tags in a config.zsh that has no line for it.
- An empty `XDG_CONFIG_HOME`, `XDG_STATE_HOME`, `XDG_CACHE_HOME` or `XDG_DATA_HOME` now means the default folder, instead of the folder you ran ttheme in.
- `ttheme share` refuses a link too large to open again and points to a marketplace, instead of printing one that fails for whoever opens it.
- `ttheme palette make` no longer overwrites a work file that has a typo in it; it says which file to fix.
- In Warp, a command that rewrites ttheme's files, `ttheme add` for one, no longer takes away a palette you put on with `ttheme use` while ttheme is off.
- `ttheme palette` works from the shell command; before, it did nothing unless run through its file.
- A mistyped command, option or action now exits 3 from the shell command as from the CLI, and `ttheme help <unknown>` says so instead of printing the general help.
- A verb's `--json` output piped into something that stops reading no longer ends in a stack trace.
- Network failures say what went wrong, such as a name that did not resolve or no answer in time.
- `ttheme update` exits non-zero when it could not reach a marketplace or check for a release.
- A paste or a terminal answer that is cut short no longer locks up Browse, the palette editor or find.
- Resizing the window while holding a key no longer garbles preview until the key is let go.
- Moving the mouse a little while clicking in preview no longer closes it and leaves stray text at the prompt.
- Browse's search says the marketplace index is not JSON when a portal or a proxy answers in its place.
- find says its search failed, in red, when no site could be reached, rather than that there are no posts.
- Browse's search stops looking up names when the server gives no answer in 20 seconds.
- Pasting a long text into preview no longer freezes it.
- Pasting a very long text into Browse no longer slows every key after it.
- Alt+enter no longer closes Browse, the palette editor or find.
- Preview's list says how many rows are above and below the window.

## 1.2.85

- A marketplace palette whose `subject` names a built-in character by an old id, `vocaloid/miku` for one, fails `ttheme marketplace check` until it names the new id, `vocaloid/hatsune-miku`; it still installs and shows.
- `ttheme use` and every other shell command take a palette or path with `-h` in its name, such as `akemi-homura`, instead of printing their usage

## 1.2.84

- Every built-in palette whose character has a danbooru tag now goes by the character's full name: `bocchi` is `gotoh-hitori`, `gojo` is `gojo-satoru`, `joker` is `amamiya-ren`. A palette you installed under the old name stays installed under it but no longer updates; add the new name to follow it, and pin or tune it again there.
- Search marketplace finds works by their titles and palettes by their whole names. It no longer finds a work by the name of a character in it; look for the work, then the character on the site's page for that work.

## 1.2.83

- The ttheme-palette agent skill is about 30% shorter with the same steps, so an agent following it spends less of its context.

## 1.2.82

- Search marketplace in Browse answers a character's name sooner: it no longer looks up the works of a character ttheme already knows, and a file names.ttheme.dev fails to send is asked for again on its own instead of the whole search starting over.

## 1.2.81

- Search marketplace in Browse finds a work or a character typed in any language you know it by, such as 치이카와 or ぼざろ, and lists the work with every marketplace that has palettes of it. It asks names.ttheme.dev once you stop typing; `TTHEME_NAME_LOOKUP=off` keeps it to the text alone. When no marketplace has it yet, Request a palette opens the request form on GitHub with the name filled in.
- A Preview filter that finds nothing offers ⌕ Search marketplace for it, and `enter` or a click takes the filter to Browse.

## 1.2.80

- ttheme installs with Bun too: `bunx @kecan0406/ttheme@latest init`. `init` remembers whether npx or bunx ran it, and `ttheme update` checks for and installs a new release the same way, so a Bun setup needs no npm. ttheme still runs on Node.js 22 or newer.
- `init` stops when it finds no Node.js 22 or newer on PATH, where under bunx alone it used to finish an install whose `ttheme` command then failed in every tab.

## 1.2.79

- An ssh pin takes in Ghostty under the alias Ghostty 1.4 suggests, `alias ssh='ghostty +ssh --'`, and when you run `ghostty +ssh` yourself.
- After `reset` in Ghostty 1.4 or Alacritty, which put back only the default palette's 16 ANSI colors, a tab shows its own palette again at the next prompt.

## 1.2.78

- The ttheme-palette skill is skill format 3: an older copy, which may still take the first anchor for the color a palette leans toward, asks to be updated before it starts. The skill also says where a color no ANSI role holds, such as an orange between red and yellow, goes.

## 1.2.77

- Palettes no longer carry a `signature`: every palette is measured, fixed and turned into its other mode by the same rules. ttheme ignores a `signature` line a marketplace's file still holds, and `ttheme marketplace check` warns about it.
- An ANSI color a palette's signature let off its role keeps the role now: 61 colors in 42 built-in palettes moved, so red, green and yellow read as red, green and yellow again, and every built-in palette's other mode was made again.
- A palette's other mode tints its background and grays with the cursor's hue, keeps the foreground's own hue and shows the selection at one tone, the same for every palette.
- The palette editor drops `*` and the ✦ mark, and the builder its signature picks.
- `ttheme palette make` takes any number of anchors, `cursor` always among them.
- Share codes start with `tt8:`, and a `tt7:` link no longer opens.
