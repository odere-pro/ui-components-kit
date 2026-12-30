---
description: "The Svelte library: how a part is written in Svelte 5, its own stories and tests, and the outside check that keeps it equal to the Astro library."
tags: [svelte, storybook, testing]
timestamp: 2026-12-24T12:54:00Z
---

# @odere-pro/ui-components-kit-svelte

**Bottom line:** the Svelte 5 library. It has its own components, stories, tests and helpers, and it shares no code with `packages/astro`. It uses the foundation packages `tokens`, `css`, `core`, `icons` and `markdown`. The private package `e2e/parity` compares what the 2 libraries draw.

## Why

The owner asked for 100% parity, and for 2 libraries that are completely separate, on 2026-12-24. [ADR 0028](../../docs/adr/0028-separate-libraries-equal-output.md) holds the decision.

## How

| File | Role |
|---|---|
| `src/components/<Name>/` | All files of 1 component. The `AGENTS.md` of the folder lists them. See [The folder of a component](#the-folder-of-a-component) |
| `src/form/`, `src/list/`, `src/markdown/`, `src/diff/` | The inner parts of the components |
| `src/compositions/`, `src/screens/`, `src/guide/`, `src/test/` | The files that only stories and tests use. The package does not ship them |
| `src/checked.ts` | Throws `<Name>: <problems>` when the props have a problem |
| `src/given-props.ts` | `givenProps` of `core`, and it keeps the symbol keys. Svelte gives `{@attach}` to a component under such a key. Import it in place of the one of `core` |
| `src/root-attributes.ts` | `rootAttributes` of `core`, and it takes a `class` that is a list or an object, as an element of Svelte does |
| `src/focus.ts` | Tells if a part holds the focus, and writes the status text. The script of `core` writes its text 1 frame after a click, so `tell` writes the newest text again in that frame. A component uses it when a prop takes away the button that the user pressed |
| `src/changes.test.ts`, `src/test/changes-page.ts` | Change the props of a component on the page in Chromium, and check the focus, the status and the values. Add a case when a component keeps state |
| `src/kept-state.test.ts` | Change the props while a panel is open, an error shows, or the user chose a file. The state and the focus stay |
| `src/dialog-changes.test.ts` | Change the prop `open` of a Dialog on a real page: it opens and closes, and with `bind:open` the page gets its own state back after Escape |
| `src/figure-changes.test.ts` | Change the drawing of a Figure while its window is open and after it closes. The drawing is on the page 1 time |
| `src/late-content.test.ts` | Give a CopyButton its code block and an AgentAura its content after the mount |
| `src/test/browser-page.ts` | Builds a page of a test and opens it in Chromium |
| `src/events.ts` | The types of the events of each component. `EventProps<'Dialog'>` gives the props `onconfirm` and `ondismiss`. The names come from the lists of `core`. `core` has no type for most of the details, so they are here |
| `src/new-change.svelte.ts`, `src/new-change.test.ts` | `roundOf` draws ChangePreview and ReviewPanel again when the app gives another change after a decision of the user. An equal change keeps the decision. InlineDiff does this for each hunk. The test also proves that the text of the MultiSelect equals the boxes that the form sends |
| `src/form/FilledLine.svelte`, `src/form/filled-by.ts` | The line that says who filled the control, for the 8 parts with `filledLabel`. `filledBy` makes the text empty when the user changes the value, and gives it back after a reset, so `bind:filledLabel` tells the app |
| `src/two-way.svelte.ts`, `src/form/controls.ts` | `bind:value`, `bind:values` and `bind:checked` of the form controls. `twoWay` tells the first value from the value that the user gave, and `controls.ts` reads and writes the native elements. See [The form controls and bind](#the-form-controls-and-bind) |
| `src/two-way.test.ts`, `src/test/two-way-page.ts` | Do the user action of each form control with `bind:` in Chromium, and prove that the app and the control have the same value. A form control with no `bind:` stays as it was |
| `src/while-shown.ts` | `{@attach whileShown(bind)}` binds a behaviour of `core` while the element is on the page |
| `src/page-scrollspy.ts` | Counts the parts that use the 1 scrollspy of the page (PartNav, Toc, ProgressBar), and stops it when the last one leaves |
| `src/markdown/page-ids.ts` | Keeps the ids of 2 Markdown texts on 1 page apart. On the server, the list of texts hangs on the abort signal of the render, so 2 requests share nothing. That needs Svelte 5.57 or newer. In the browser, a text gets its ids again when an earlier text leaves |
| `src/test/StoryHost.svelte` | Draws a story: it turns the `slots` of the args into snippets |
| `src/events.test.ts`, `src/test/events-page.ts` | Do the user action of each event in Chromium, and prove that the listener of the prop hears it 1 time, also after the prop changes. A new event with no case fails the type check |
| `src/test/render-html.ts` | Gives the server HTML of a component to a render test |
| `src/test/while-shown.ts` | Takes the place of `src/while-shown.ts` in Storybook (`test-binds.ts`), so that `stopComponentScripts` can stop each behaviour. `startComponentScripts` starts them again after each story, as the scripts of an Astro page do |
| `own-parts.ts` | Lets an example import the package by its name in Storybook and in a test |
| `build.ts` | Packs only the files that ship, because `svelte-package` reads each file of its input folder and fails on the types of the stories |
| `facts/`, `examples/patterns/` | The generator of the facts for agents, and 1 page for each pattern. [facts/AGENTS.md](facts/AGENTS.md) tells how |

### Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/ui-components-kit-svelte exec vitest run --project unit` | The render tests |
| `pnpm --filter @odere-pro/ui-components-kit-svelte exec vitest run --project stories-dark <Name>` | The stories of 1 part in Chromium with axe. `stories-light` is the other mode |
| `pnpm --filter @odere-pro/ui-components-kit-parity run test` | The outside check: the same stories, ids and HTML in the 2 libraries |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run typecheck` | `tsc`, then `svelte-check`, which fails on a warning |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run lint` | ESLint |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run build` | `build.ts` puts the code in `dist/src` and the types in `dist/types`. Then `facts/build.ts` writes `dist/facts` |
| `pnpm --filter @odere-pro/ui-components-kit-svelte run storybook` | Storybook on port 6007. `.storybook/library-name.ts` gives the name of the library, which `manager.ts` shows at the top of the sidebar and first in the browser tab. The button "Run tests" tests the dark mode only, because Storybook gives the 2 test projects of light and dark the same name |

## The folder of a component

All files of a component are in `src/components/<Name>/`, as in [ADR 0030](../../docs/adr/0030-component-folder-and-code-to-copy.md).

| Path | What it holds |
|---|---|
| `<Name>.svelte`, `<Name>.test.ts` | The component and its render tests |
| `<Name>.stories.ts` | The stories, when 1 file is enough |
| `stories/` | The stories and their helpers, when there are more files |
| `example/` | The example: the code to copy for a first use, and its story |
| `AGENTS.md` | The list of the files, what the component needs, and its facts |

- `make docs guides` writes each `AGENTS.md` from the files and the imports. It keeps the text under "Facts". `make docs guides-check` fails when one is old, or when a file is missing or outside its folder.
- `stories` in `.storybook/main.ts` lists the examples first, so a click on a component in the sidebar opens its example.
- Only `<Name>.svelte` and its helpers ship. The package leaves out the stories, the tests, the example and the guide.
- A helper that 2 or more components use is in `src/test/`.

## The code to copy

- Each story has the panel "Code". It shows the install line, the styles, the packages and components that the story needs, and the code to paste.
- The code follows Controls. The code of a composition or a screen has all its files, and 1 command that writes them.
- `src/test/copied-code.test.ts` renders the code of each story and compares it with the story. `make pkg fixture` checks the types of all the copied code, and opens each example, composition and screen in a real app.
- A story of a new component gets this with no work. Write only `example/<Name>.svelte` and `example/<Name>Example.stories.ts`: copy the ones of another component.
- Name no file of a composition or a screen `server.ts`: SvelteKit refuses to load such a file in the browser.

## The form controls and bind

An app can write `bind:value`, `bind:values` or `bind:checked` on a form control. [ADR 0032](../../docs/adr/0032-bind-the-svelte-form-controls.md) holds the decision.

- `bind:` adds no prop. It makes a prop of the contract work in 2 directions, so the HTML stays equal to Astro.
- Without `bind:`, the prop is only the first value, as in Astro. A new value of the app changes the first value and keeps the input of the user.
- With `bind:`, a new value of the app shows at once. The last value that the app itself gave is the first value, and a form reset gives it back to the control and to the app.
- Svelte does not tell a component if its parent uses `bind:`. `twoWay` finds out at the first input of the user: it writes the value, then reads the prop again.
- `twoWay` also reads the prop before it writes. Without that read, Svelte compares the new value with the value of the first render, and drops a write that is equal to it. The user was then not able to untick a box that the app ticked later.
- Svelte writes an empty `value` on a check box when the app takes `value` away. The Checkbox removes the attribute itself, so the form sends `on` again.
- The Option sets `defaultChecked` before `name`. A chosen button that joins a group takes the choice from the group, so the other order left an OptionGroup with a new name and a new value with no choice.
- A value must still pass the check of the contract. If an app changes the options, it gives a value that is in them in the same step.

## The state before the first paint

`mode.prePaint` and `sideColumns.prePaint` of `core` are scripts as a text. They set the saved mode, and the saved side columns of a Frame with `sideControls`, before the first paint.

- An app puts the text in the `head` of `src/app.html`. If its policy refuses inline scripts, it saves the text as a file in `static/` and loads it with `<script src>`.
- Without the script, the Frame sets the saved widths when it starts in the browser.

## Rules for a component

1. Never import a file of `packages/astro`. ESLint fails on it.
2. Keep the props of the contract in `core`. Do not add, drop or rename a prop. For a form control, make the value of the user a `$bindable` prop with `twoWay`.
3. Read the props with `$props()` and compute each value with `$derived`, so that a new prop value changes the page.
4. A slot of the spec is a snippet prop with the same name. The default slot is `children`.
   A part tests if the snippet is given, not if it draws something. Svelte cannot read what a snippet draws. Give no `top`, `left`, `right` or `header` to Frame when it has no content.
5. Make ids with `$props.id()` as the key: `partId('dialog', 'title', uid)` and `formControlParts('field', texts, uid)`. A counted id differs between the server and the browser.
6. Bind a behaviour on the root with `{@attach whileShown(dialogOpening.bindDialog)}`. Use the function for 1 root, not the function for a whole page. If the behaviour reads children that a prop can change, give that data as the second argument.
7. For a form control, write `defaultValue` and `defaultChecked` from `bound.start`. Then a form reset gives the first value back.
8. Svelte keeps a line break between 2 inline elements as a space. Write them with no white space between them, `/><Button`, where the page must show no space. Write `{' '}` where it must.
   Keep a space and the text after it in the same block: ``{#if number}…{` ${title}`}{:else}{title}{/if}``, not `{#if number}…{' '}{/if}{title}`. Svelte makes 2 text nodes of the second form. Chromium rounds the width of each node up to 1/64 px, so the text can start 1 pixel further right than in Astro.
9. Do not use `{@const}` or a syntax that needs a Svelte newer than the `peerDependencies`.
10. A new or changed story needs the same change in the Astro library. The outside check fails until both have it.
