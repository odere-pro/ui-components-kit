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
| `src/components/<Name>/` | The component `<Name>.svelte`, its stories and its render tests |
| `src/form/`, `src/list/`, `src/markdown/`, `src/diff/` | The inner parts of the components |
| `src/compositions/`, `src/screens/`, `src/guide/`, `src/test/` | The files that only stories and tests use. The package does not ship them |
| `src/checked.ts` | Throws `<Name>: <problems>` when the props have a problem |
| `src/given-props.ts` | `givenProps` of `core`, and it keeps the symbol keys. Svelte gives `{@attach}` to a component under such a key. Import it in place of the one of `core` |
| `src/root-attributes.ts` | `rootAttributes` of `core`, and it takes a `class` that is a list or an object, as an element of Svelte does |
| `src/focus.ts` | Tells if a part holds the focus, and writes the status text. A component uses it when a prop takes away the button that the user pressed |
| `src/components/Dialog/bind-with-openers.ts` | Binds the Dialog, and each button that opens it and comes later |
| `src/components/Tooltip/bind-to-control.ts` | Binds the Tooltip again when the app draws its control again |
| `src/changes.test.ts`, `src/test/changes-page.ts` | Change the props of a component on the page in Chromium, and check the focus, the status and the values. Add a case when a component keeps state |
| `src/test/browser-page.ts` | Builds a page of a test and opens it in Chromium |
| `src/events.ts` | The types of the events of each component. `EventProps<'Dialog'>` gives the props `onconfirm` and `ondismiss`. The names come from the lists of `core`. `core` has no type for most of the details, so they are here |
| `src/new-change.svelte.ts`, `src/new-change.test.ts` | `roundOf` draws ChangePreview and ReviewPanel again when the app gives another change after a decision of the user. An equal change keeps the decision. InlineDiff does this for each hunk. The test also proves that the text of the MultiSelect equals the boxes that the form sends |
| `src/while-shown.ts` | `{@attach whileShown(bind)}` binds a behaviour of `core` while the element is on the page |
| `src/page-scrollspy.ts` | Counts the parts that use the 1 scrollspy of the page (PartNav, Toc, ProgressBar), and stops it when the last one leaves |
| `src/markdown/page-ids.ts` | Keeps the ids of 2 Markdown texts on 1 page apart. On the server, the list of texts hangs on the abort signal of the render, so 2 requests share nothing. That needs Svelte 5.57 or newer. In the browser, a text gets its ids again when an earlier text leaves |
| `src/test/StoryHost.svelte` | Draws a story: it turns the `slots` of the args into snippets |
| `src/events.test.ts`, `src/test/events-page.ts` | Do the user action of each event in Chromium, and prove that the listener of the prop hears it 1 time, also after the prop changes. A new event with no case fails the type check |
| `src/test/render-html.ts` | Gives the server HTML of a component to a render test |
| `src/test/while-shown.ts` | Takes the place of `src/while-shown.ts` in Storybook (`test-binds.ts`), so that `stopComponentScripts` can stop each behaviour. `startComponentScripts` starts them again after each story, as the scripts of an Astro page do |
| `build.ts` | Packs only the files that ship, because `svelte-package` reads each file of its input folder and fails on the types of the stories |
| `facts/`, `examples/` | The generator of the facts for agents, and 1 example for each component and each pattern. [facts/AGENTS.md](facts/AGENTS.md) tells how |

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

## Rules for a component

1. Never import a file of `packages/astro`. ESLint fails on it.
2. Keep the props of the contract in `core`. Do not add, drop or rename a prop.
3. Read the props with `$props()` and compute each value with `$derived`, so that a new prop value changes the page.
4. A slot of the spec is a snippet prop with the same name. The default slot is `children`.
   A part tests if the snippet is given, not if it draws something. Svelte cannot read what a snippet draws. Give no `right` or `header` to Frame when it has no content.
5. Make ids with `$props.id()` as the key: `partId('dialog', 'title', uid)` and `formControlParts('field', texts, uid)`. A counted id differs between the server and the browser.
6. Bind a behaviour on the root with `{@attach whileShown(dialogOpening.bindDialog)}`. Use the function for 1 root, not the function for a whole page. If the behaviour reads children that a prop can change, give that data as the second argument.
7. For a form control, write `defaultValue` and `defaultChecked`. Then a form reset gives the first value back.
8. Svelte keeps a line break between 2 inline elements as a space. Write them with no white space between them, `/><Button`, where the page must show no space. Write `{' '}` where it must.
9. Do not use `{@const}` or a syntax that needs a Svelte newer than the `peerDependencies`.
10. A new or changed story needs the same change in the Astro library. The outside check fails until both have it.
