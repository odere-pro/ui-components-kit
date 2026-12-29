---
description: "The example compositions of the React library: real screens made of the components, with a play test for each task of a user."
tags: [react, storybook, patterns]
timestamp: 2026-12-26T15:16:00Z
---

# src/compositions

**Bottom line:** each folder is 1 example screen that a person can use in Storybook. The library does not export it. The titles are `Compositions/<group>/Examples/<name>`. The pages of `markdown-mapping/` have the title `Compositions/Markdown/Component mapping`.

## Why

A story of 1 component does not show if the components work together. An example does, with the words and the data of a normal app.

## How

- An example uses the components with their public props. If a part cannot do what the example needs, write that in [TODO.md](TODO.md). Do not change the part for the example.
- An example folder holds the TSX file, its script, its stories, and its style or data if it needs them. The folder `shared/` holds what 2 or more examples use.
- The script of an example does the work of the app: it checks, saves, deletes and undoes. The behaviours of `@odere-pro/ui-components-kit-core` do the rest.
- The root of an example starts its script with `useRoot` and `useShown(root, bind)`. The script stops when the example leaves the page. `Example.tsx` takes the script as the prop `bind`. Keep `bind` outside the component, because a new function starts the script again.
- `bindExample` takes the root of the example or an element around it. `useShown` gives the root, and a story gives its canvas.
- The scripts change the page directly. So the markup of an example has no state and reads only fixed data, and React never draws over a change of the script.
- An example with a script starts with `'use client'`, because `bind` is a function and a Server Component cannot give it.
- A form control gets its first value as `defaultValue`, `defaultValues` or `defaultChecked`. The script and the user own the value after that.
- A script can move or hide a node that React drew, but it keeps the node in the same parent. `leaving.test.ts` does the action of each example, with StrictMode and without it. Then it draws the example again and takes it off the page. A lost change, an error or a node that stays fails.
- The style of an example gives only the place of the parts. It reads the `--ui-*` variables.
- A cell with `data-wide` leaves a Table when the example is narrower than 440 px. Use it for a column that the reader can do without on a phone. Keep a sum on 1 line with a no-break space.

### Stories

- `startExample` stops each behaviour that `useShown` started, then binds the behaviours to the canvas. `keepPage` stops them again after the story.
- `toastSays` waits for the text of the Toast, then for the end of its motion, then checks that the reader sees it. Do not put `toBeVisible` of a Toast in a `waitFor`: its limit of 1 s is real time, so on a busy computer it ends before the motion does.
- `bindExample` marks its root with `data-example-bound`, so a second bind of the same example does nothing. With 2 binds, Undo does nothing.
- A press on a link to `#id` stays in the frame of the story: `.storybook/preview.ts` does that for each story. So a story can follow such a link in its `play`.
- A story does what a user does and tests what the user sees. `toHaveTextContent` also reads a hidden text, so use `toBeVisible` for a message.
- A story that ends in the view of a different story has the tag `visual-none`.

### Forms

- A Button with `submit` sends the form, also with Enter in a field. `showSending` shows its `sendingLabel` with `buttonSending` of `@odere-pro/ui-components-kit-core`, and tells the reader in a `role="status"`.
- The form of Sign in has `method="post"`. Before the script starts, the browser sends a form by itself, and a password must not go into the address.
- `checkFields` of `shared/checks.ts` runs the checks and gives each message to `formMessages.setMessage` of `@odere-pro/ui-components-kit-core`. Each Field with a check has an `invalidLabel`.
- The server is a promise in `shared/fake-server.ts`. Sign in accepts a password from its length, so no file holds a password.

### Reading progress

- The page Reading progress of the guide shows the story `InAFrame` in 2 frames. Its check is true at each width, because a frame can be as narrow as a phone.
- The percent beside the place on a phone is not in a ProgressBar, so the example starts `progress.watchProgress` on it.
- `handbook.ts` computes the minutes of a part from its words.
- The last part is short, so the example shows that the scrollspy marks it at the end of the page. `JumpsToEachPart` presses each link of the PartNav and checks that this part is current.

### Parts of a document

- The 6 examples `steps-with-commands/`, `diagram-with-a-key/`, `budget-chart/`, `command-reference/`, `api-reference/` and `questions/` are the building blocks of a page of live documentation. The screen `../screens/live-docs/` joins them.
- `<Name>.tsx` is the example with its frame. `<Name>Content.tsx` is the content alone, so a page can use it in a Part.
- The content takes `level` and `part`. With `part="2"`, its Sections have the numbers 2.1, 2.2 and so on.
- `data.ts` holds the list `sections`, so the Toc and the PartMenu of a page read the same titles.
- A command in a cell is an InlineCommand. A code block in a cell breaks a command into single letters at 390 px.

## Files

| Path | What it shows |
|---|---|
| `confirm-a-delete/` | A Dialog that asks, then a Toast with Undo |
| `edit-in-a-dialog/` | A form in a Dialog, with a fault that keeps the Dialog open |
| `row-menu/` | A Menu in each row of a Table, with Undo |
| `account-menu/` | A Menu in the top bar, with its pages |
| `filter-in-a-popover/` | A Popover with 2 filters for a Table |
| `search-the-app/` | A SearchDialog in the top bar, with links to the cards of the page and 1 action. Storybook uses Cmd+K for its own search, so the canvas needs the focus first |
| `settings-form/` | A page of settings: checks, summary, sending and sent |
| `sign-in/` | A sign-in card with a wrong password |
| `reading-progress/` | A long document whose side column follows the reader |
| `markdown-examples/` | A README, an article with a Toc and the answer of an agent, each from a Markdown file. The stories Files show 3 more files |
| `markdown-mapping/` | 1 page for each part that a Markdown text draws: the source and the result. `mapping.ts` holds the data. To add a part, add a row there, a story with 1 line and a row in `specs/Markdown.md` |
| `steps-with-commands/` | Numbered steps with a command to copy: a code block for the main command, and an InlineCommand in a sentence |
| `diagram-with-a-key/` | A drawing that opens large, and a key with 1 link for each part. Each link goes to a Section of the example |
| `budget-chart/` | A BarChart with a target, the verdict in words, the same numbers in a Table and the source of each number |
| `command-reference/` | A Table of commands with 1 chip for each group. A press on a command copies it |
| `api-reference/` | The endpoints, 1 call with its answer, the status codes and what the API does not have. The story No API shows a service with no API |
| `questions/` | Questions with an ID and a source, and 1 chip for each reader |
| `leaving.test.ts`, `leaving-page.tsx` | The test that each example leaves the page with no error |
| `shared/` | The start of an example, the checks, the messages and the frame. `CodeBlock.tsx` draws a coloured command, and `sections.ts` gives a Section its number |
