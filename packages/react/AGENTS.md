---
description: 'The React library: the recipe for 1 component in React 19, its own stories and tests, and the outside check that keeps it equal to the Astro library.'
tags: [react, storybook, testing]
timestamp: 2026-12-26T12:30:00Z
---

# @odere-pro/ui-components-kit-react

**Bottom line:** the React 19 library. It has its own components, stories, tests and helpers, and it shares no code with `packages/astro` and `packages/svelte`. It uses the foundation packages `tokens`, `css`, `core`, `icons` and `markdown`. The package is private until its first release.

## Why

The owner asked for 100% parity in each library on 2026-12-26. [ADR 0028](../../docs/adr/0028-separate-libraries-equal-output.md) holds the decision: the libraries stay separate, and their output is equal. The private package `e2e/parity` compares what they draw.

## How

| File                                                                                             | Role                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/<Name>/`                                                                         | All files of 1 component, as in [ADR 0030](../../docs/adr/0030-component-folder-and-code-to-copy.md)                                                                                                                                                                                                                 |
| `src/Icon.tsx`                                                                                   | Draws 1 icon of the package `icons`. An app gives it as the content of a slot                                                                                                                                                                                                                                        |
| `src/form/`, `src/list/`                                                                         | The inner parts of the components                                                                                                                                                                                                                                                                                    |
| `src/markdown/Blocks.tsx`, `Inlines.tsx`, `RichTable.tsx`, `Diff.tsx`, `draw.ts`, `draw.test.ts` | Draw the tree of a Markdown text                                                                                                                                                                                                                                                                                     |
| `src/markdown/PageTexts.tsx`, `use-text-on-page.ts`, `page-ids.ts`, `page-ids.test.ts`           | Keep the ids of 2 texts apart. See [The ids of a Markdown text](#the-ids-of-a-markdown-text)                                                                                                                                                                                                                         |
| `src/markdown-ids.test.ts`, `src/test/markdown-pages.tsx`                                        | Test the ids on the server, in the hydration and after each change in Chromium                                                                                                                                                                                                                                       |
| `src/test/markdown/`                                                                             | The Markdown files, the picture and the helpers of the stories of the Markdown                                                                                                                                                                                                                                       |
| `src/guide/`                                                                                     | The 11 pages of the design guide and their tools. The package does not ship them. Its `AGENTS.md` tells how to write a page                                                                                                                                                                                          |
| `src/compositions/`                                                                              | The example screens made of the components. The package does not ship them. Its `AGENTS.md` tells how an example works                                                                                                                                                                                               |
| `src/screens/`                                                                                   | The 7 screens of an example app. The package does not ship them                                                                                                                                                                                                                                                      |
| `src/screens.test.ts`, `src/test/screens-page.tsx`                                               | Use each screen in StrictMode in Chromium, draw it again after a change of its script, then take it away                                                                                                                                                                                                             |
| `src/test/`                                                                                      | The files that only stories and tests use. The package does not ship them                                                                                                                                                                                                                                            |
| `src/checked.ts`                                                                                 | Throws `<Name>: <problems>` when the props have a problem                                                                                                                                                                                                                                                            |
| `src/has-content.ts`                                                                             | `hasContent` tells if a slot has content                                                                                                                                                                                                                                                                             |
| `src/use-root.ts`                                                                                | `useRoot` keeps the root element and gives it to the `ref` of the app. `useShown` binds a behaviour of `core` while the root is on the page. When it binds again, it gives the focus back to the element that had it, if nothing else has the focus                                                                  |
| `src/events.ts`                                                                                  | `EventProps<'Dialog'>` gives the types of `onConfirm` and `onDismiss`. `takeEvents` takes these props out, and `useEvents` listens on the root                                                                                                                                                                       |
| `src/form/use-form-value.ts`, `src/form/controls.ts`, `src/form/values.ts`                       | The value of a form control. See [The form controls](#the-form-controls)                                                                                                                                                                                                                                             |
| `src/form/FormMessage.tsx`                                                                       | The message of a form control. A script of `core` can write in it, so it keeps 1 text node                                                                                                                                                                                                                           |
| `src/focus.ts`                                                                                   | Tells if a part holds the focus, and writes the status text                                                                                                                                                                                                                                                          |
| `src/aura-changes.test.ts`                                                                       | Change `working`, the words and the control of an AgentAura that stays on the page                                                                                                                                                                                                                                   |
| `src/app-choices.test.ts`                                                                        | Give the decision or the current file of the app to ChangePreview, InlineDiff and ReviewPanel, and look at the focus and the status                                                                                                                                                                                  |
| `src/new-change.tsx`                                                                             | `BeforeChange` looks at the page before React changes it. `useRound` starts a part again when the app gives a new change after the decision of the user                                                                                                                                                              |
| `src/new-change.test.ts`                                                                         | Give a new change to a part that the user decided on. An equal change keeps the decision                                                                                                                                                                                                                             |
| `src/diff/DiffCode.tsx`                                                                          | Draws the code of 1 diff line, with a swatch before each colour. The text after a colour stays 1 text node, because Chromium draws 2 nodes with other pixels                                                                                                                                                         |
| `src/page-scrollspy.ts`                                                                          | Counts the parts that use the 1 scrollspy of the page, and stops it when the last one leaves                                                                                                                                                                                                                         |
| `src/while-shown.ts`                                                                             | Binds a behaviour. In Storybook, `test-binds.ts` puts `src/test/while-shown.ts` in its place, so that a story can stop the scripts                                                                                                                                                                                   |
| `src/test/StoryHost.tsx`, `src/test/slots.tsx`                                                   | Draw a story: they turn the `slots` of the args into props                                                                                                                                                                                                                                                           |
| `src/test/react-warnings.ts`, `.storybook/warnings.ts`                                           | A warning of React fails the render test or the story                                                                                                                                                                                                                                                                |
| `src/hydration.test.ts`                                                                          | Draws each story on the server, then hydrates it in Chromium in StrictMode. A warning, or a page that React draws again, fails. `src/test/browser-page.ts` gives an asset with `?url&no-inline` the same address in the browser as on the server. The preload link of an image goes to the head, as in a server page |
| `src/form-values*.test.ts`, `src/test/form-values-page.tsx`                                      | Do the user action of each form control in Chromium, and compare the control with the state of the app                                                                                                                                                                                                               |
| `src/events.test.ts`, `src/test/events-page.tsx`                                                 | Do the user action of each event. The listener hears it 1 time, also after the prop changes. A component with `useEvents` and no case fails                                                                                                                                                                          |
| `src/changes*.test.ts`, `src/test/changes-page.tsx`                                              | Change the props of a component that stays on the page                                                                                                                                                                                                                                                               |
| `src/one-text.test.ts`                                                                           | Draws each story of a component on the server. It fails when React puts `<!-- -->` between 2 texts                                                                                                                                                                                                                   |
| `src/text-changes.test.ts`, `src/test/text-changes.tsx`                                          | The same cases for the text, table and status components. They use the page of `changes-page.tsx`                                                                                                                                                                                                                    |
| `visual/` | The pictures of each story in a Linux container, compared with the images of Astro. Its `AGENTS.md` tells how |
| `measure/`                                                                                       | The measures of each story of the static Storybook                                                                                                                                                                                                                                                                   |
| `own-parts.ts`                                                                                   | Lets an example import the package by its name in Storybook and in a test                                                                                                                                                                                                                                            |
| `.storybook/preparing.css`                                                                       | Storybook hides the page when a story loads for more than 100 ms. That can happen at the moment when React starts the components, and then a part that measures itself has no size. This file keeps the size of the page, and the cover of Storybook stays on top                                                    |
| `.storybook/main.ts`                                                                             | The settings of Storybook. If a story imports a new package, add the package to `optimizeDeps.include`. Without this, Vite loads the tests again in the middle of a run, and a story gets 2 copies of React. An empty cache shows the fault, as in CI                                                                |
| `build.ts`                                                                                       | Builds only the files that ship                                                                                                                                                                                                                                                                                      |

### Commands

Run each command from this folder. Put `tmp/plan/heavy.sh` of the main checkout before a command with Chromium, when that file is there.

| Command                                                                               | What it does                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm exec vitest run --project unit`                                                 | The render tests, the copied code, the hydration and the behaviour tests                                                                                                                         |
| `pnpm exec vitest run --project stories-dark <Name>`                                  | The stories of 1 component in Chromium with axe. `stories-light` is the other mode                                                                                                               |
| `make test measure LIBRARY=react`                                                     | Each story of the static Storybook in Chromium: cut text, low contrast, a page that scrolls sideways, and a story that depends on the one before it. `measure/AGENTS.md` tells how to run 1 part |
| `pnpm run typecheck`, `pnpm run lint`, `pnpm run build`                               | The types, ESLint and the package                                                                                                                                                                |
| `pnpm --filter @odere-pro/ui-components-kit-parity exec vitest run src/react.test.ts` | The outside check: the same story files, ids, names and HTML as Astro                                                                                                                            |
| `pnpm run storybook`                                                                  | Storybook on port 6008                                                                                                                                                                           |

## The recipe for 1 component

1. Read `specs/<Name>.md`, then the Astro and the Svelte version, then a React component of the same kind:

   | Kind                  | Example to follow                      |
   | --------------------- | -------------------------------------- |
   | Only HTML             | `Section`, `List`, `Frame`             |
   | A link or a button    | `Link`, `Button`                       |
   | A behaviour of `core` | `Toc`, `AppNav`                        |
   | Events                | `Dialog`                               |
   | A form control        | `Field` (text), `Checkbox` (on or off) |

2. Copy the `.stories.ts` and `.test.ts` files of Svelte. Change the ending of each import from `.svelte` to `.tsx`. Do not change a story id, a title, a name or an assertion.
3. Write `<Name>.tsx` by the rules below.
4. Write `example/<Name>.tsx`. It imports `@odere-pro/ui-components-kit-react/<Name>`, as an app does.
5. If the component has events, add a case to `src/events.test.ts` and `src/test/events-page.tsx`.
6. If it is a form control, add it to `src/form-values.test.ts` and `src/test/form-values-page.tsx`.
7. If it keeps state while its props change, add a case to `src/changes.test.ts`.
8. Run `make docs guides`. It writes the `AGENTS.md` of the folder. Write what only this component has under "Facts".
9. Run `typecheck`, `lint`, `unit`, the stories of the component in the 2 modes, then the outside check.

## Rules for a component

1. Import no file of another library. ESLint fails on it.
2. Keep the props of the contract in `core`. The types are `ContractProps`, then the slots, then the attributes of the root element: `Own & Omit<ComponentProps<'nav'>, keyof Own | 'children'>`.
3. Take `ref` out of the props first, and give the others to `checked`, then to `givenProps`. The attributes that remain go to `rootAttributes`.
4. A slot of the spec is a prop of the type `ReactNode` with the same name. The default slot is `children`. Test a slot with `hasContent`, because `false` and `''` draw nothing.
5. Make ids with `useId()` as the key: `partId('dialog', 'title', useId())`. A counted id differs between the server and the browser.
6. Bind a behaviour with `useRoot` and `useShown`. If the behaviour reads children that a prop can change, give that data as text in the argument `again`, such as `JSON.stringify(items)`. An array is new in each render, so it binds too often.
7. Call `useShown` before `useFormValue`. The behaviour must exist before the value goes to it.
8. An event is a prop `on<Event>`, such as `onConfirm`. It takes the `CustomEvent` of the root, so `event.preventDefault()` works as in the 2 other libraries.
9. Start the file with `'use client'` when it uses `useRoot`, `useFormValue` or `useEvents`. A component with no hook, or only `useId`, does not need it.
10. A behaviour of `core` can change the page. Do not give React a node that `core` replaces. Keep 1 text node, as `FormMessage` does, or give the element a `key` that changes with the props.
11. React drops a line break between 2 elements. Astro keeps it as a space. Write `{' '}` in an example or a story where Astro shows a space.
12. React writes `data-small` as `data-small="true"`. Write `data-small=""`.
13. React has no scoped style. If the Astro file has a `<style>`, use the same style in a `style` prop, and list it with a reason in `e2e/parity/src/react-exceptions.ts`.
14. The ref of React 19 can be a function that returns its cleanup. `useRoot` handles this. Do not use `forwardRef`.
15. Draw the text between 2 elements as 1 text node. Write ``{`${added} `}``, not `{added}{' '}`. React makes 2 text nodes of the second form, and Chromium can draw them with other pixels than the 1 text node of Astro. The server HTML shows the fault as `<!-- -->`. A `{' '}` between 2 elements is correct.

## The ids of a Markdown text

2 texts on 1 page share no id. A later text with an id of an earlier text gets a prefix such as `text-2-`. A text with a `tree` keeps its ids, and they do not count. A text with `idPrefix` keeps its prefix, and its ids count. [ADR 0033](../../docs/adr/0033-ids-of-a-text-in-react.md) holds the decision.

There are 3 known limits:

- The server HTML with no Frame can have the same id 2 times until the script runs. A page with no Frame gives `idPrefix` to the second text.
- 2 texts in 2 `Suspense` borders can draw in another order on the server than in the browser. Give each one its `idPrefix`.
- `resolve` and `components` hold functions, so a Server Component cannot give them. The part of the app that gives them starts with `'use client'`.

## The form controls

- With `value` and `onChange`, the state of the app is the value. If the app keeps the old value, the control shows the old value again.
- `onChange` gets the event and the value: `onChange={(event, value) => setTown(value)}`. The code `onChange={(event) => setTown(event.target.value)}` also works. A checkbox gives `true` or `false`.
- With `defaultValue`, the control keeps the input of the user. A `value` with no `onChange` works the same way, as in Astro.
- A form reset gives the first value back to the control and to `onChange`.
- A list has the order of the options. `src/form/in-order.ts` gives this order to the list of the app too, so an app can keep its own order.
- If the app starts with no value and listens with `onChange`, a form reset gives no value again.
- `useFormValue` listens to the native events `input` and `change`, because a behaviour of `core` sends them too. React does not control the input itself, so a new value does not move the caret.
- The value of `useFormValue` goes to `defaultValue` or `defaultChecked` of the native element.
- If a user types before the page is ready, `onChange` gives the text to the app after the hydration.
