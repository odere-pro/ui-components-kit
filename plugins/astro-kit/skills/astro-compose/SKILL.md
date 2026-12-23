---
name: astro-compose
description: "Build a whole screen of an Astro app from the @odere-pro patterns and join the events of its parts. Use when asked for an app screen, a dashboard, a chat with an agent, an agent task view, a document page or a table with a filter in an app that uses @odere-pro, or to make the parts of a screen work together. For 1 part, use astro-build."
allowed-tools: Read, Glob, Grep, Edit, Write, Bash(PYTHONPATH=* python3 -m ui_astro.facts*), Bash(PYTHONPATH=* python3 -m ui_astro.audit*)
---

# astro-compose

Build the screen from the pattern of the installed version, then join its parts with their events.

## Steps

1. Run the `facts` command on the app. It prints the installed versions, the path of the facts, the theme imports, the language and the mode.
2. If it finds no package or no facts, stop and tell the owner. Offer the skill `astro-setup`. Do not guess a prop.
3. Read `index.md` at the path that `facts` prints. Pick the pattern by the work of the user, and read its file.
4. If no pattern fits, say so. Then pick the layout component that fits: the screen of an app or a page to read.
5. Read the facts file of each part that the pattern names. Read no other component file.
6. Put the layout, the navigation and the language in 1 layout file. Each page fills its slot.
7. Write the page with fixed data first. Show the empty state and the error state in the place of the data.
8. List the events of the parts from their tables "Events". For each one, write what the page does.
9. Join the events with references/events.md. Listen on `document`, so a page change does not remove the listener.
10. Give the `seal` to 1 button: the main action. Count the layout and the page together.
11. Run `audit` on the app, then the type check and the build.
12. Do the whole task on the page: with the keyboard only, at 390 px and in both modes. Say which of the 3 you did not do.

## Commands

- `facts`: run `PYTHONPATH=${CLAUDE_PLUGIN_ROOT}/src python3 -m ui_astro.facts`.
- `audit`: run `PYTHONPATH=${CLAUDE_PLUGIN_ROOT}/src python3 -m ui_astro.audit`. Add `--file <path>` for 1 page.
- Add the path of the app when it is not the current folder, such as `--root apps/shop`.
- Exit code 0 is a pass, 1 is a finding and 2 is a wrong path. The commands need Python 3.11 or newer.

## References and examples

- [references/events.md](references/events.md): how to join the events of the parts.
- [examples/screen.md](examples/screen.md): a screen with a filter, a question and an undo.
- [examples/audit.md](examples/audit.md): the check of the app of that screen.

## Limits

- The facts of the installed version are the only source of a prop, a slot or an event. If a file does not name it, it does not exist.
- The skill allows only its Python commands without a question. `npm`, `npx` and the build need the permission of the user.
- The command `audit` counts the `seal` in 1 file. The sum of the layout and the page is your work.
