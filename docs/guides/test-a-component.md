---
description: "How to test a component of the Astro or the Svelte library: which layer finds which fault, how to write the test, and how to prove that the test can fail."
tags: [guide, testing, storybook, components]
timestamp: 2026-12-22T13:30:00Z
---

# Test a component

Bottom line: put each test in the cheapest layer that can see the fault. Then put the fault in, see the test fail, and take the fault out. A test that you never saw fail proves nothing. The skill `ds-test` follows this guide.

## The 2 libraries

The Astro and the Svelte library share no code, so each has its own stories, tests and images ([record 0028](../adr/0028-separate-libraries-equal-output.md)). In this guide, `<library>` is `astro` or `svelte`.

- A new or changed story goes in both libraries, with the same path, names and checks.
- `pnpm --filter @odere-pro/ui-components-kit-parity run test` compares the stories and their HTML. It fails until both libraries have the change.
- `make test visual-parity` compares the baseline images of the 2 libraries.
- `LIBRARY=<library>` runs a command for 1 library only, for example `make test measure LIBRARY=svelte`.

## The layers

The layers go from the cheapest to the most expensive. [Record 0020](../adr/0020-test-layers-and-known-faults.md) tells why there are layers, and [record 0022](../adr/0022-measure-each-story.md) adds the layer measure.

| Layer | Where | What it sees | What it cannot see |
|---|---|---|---|
| core | `packages/core/src/**/*.test.ts` | Events, keys, focus moves, listeners that stay, numbers | Styles and the real page |
| tokens | `packages/tokens/src/*.test.ts` | Each value and the contrast of each pair | How a component uses the value |
| css | `packages/css/src/*.test.ts` | The text of a shared rule and a print rule | The result of the rule on the screen |
| render | `packages/<library>/src/components/<Name>/<Name>.test.ts` | The HTML of a component: roles, names, ids, states, text | Size, colour, focus |
| story | `<Name>.stories.ts` or `stories/` in the folder of the component, with a `play` test | The computed style, the layout, the focus and axe, in light and dark | A real pointer, the script of the component, 2 components on a page |
| copied code | `packages/<library>/src/test/copied-code.test.ts` | The code of the Code panel draws another page than its story | A type error, a missing package. `make pkg fixture` finds these |
| measure | `packages/<library>/measure/` | In each story of the static Storybook: cut text, low contrast, a page that scrolls sideways, a hidden text in forced colours, a state that stays from the story before | If the look is the correct one |
| page | `fixtures/astro-app/test/`, `fixtures/sveltekit-app/test/` for the Svelte library, and `fixtures/react-app/test/` for the React library | The packed components on a built page: scripts, a real pointer, a finger, page changes, print, forced colours | Small shifts of the look |
| image | `packages/<library>/visual/baselines/` | Each change of the look of a story | A fault that is in the baseline too |

## Which layer for which fault

| If the fault is in | Use |
|---|---|
| An event, a key, a timer or a listener | core |
| A role, a name, a state or an id in the HTML | render |
| The state that a component gives to a component inside it | render. Use a fixture where the 2 states differ |
| A size, a gap, a column or the focus ring | story |
| The look on hover, held or disabled | page, in `pointer.test.mjs` |
| The focus ring of a control, and a disabled control that takes no press | none: `states.test.mjs` reads each fixture. Add a fixture for a new state |
| An empty value of a prop | none: `optional-props.test.ts` reads each contract. Declare a permitted empty value in the contract |
| The height of a row for a finger | page, in `pointer.test.mjs` |
| 2 or more components that work together | page, in `patterns.test.mjs`, on a page of `src/pages/pattern/` |
| The `<script>` of a component | page, in `scripts.mjs` |
| Print, forced colours or reduced motion | page, in `media-rows.mjs` |
| A text that forced colours hide, or a long word that leaves its box | measure, in `settings.test.ts` |
| A story that looks different after another story | measure, in `walk.test.ts` |
| The look as a whole | image |
| A difference between the 2 libraries | none: `e2e/parity` compares each story |
| Hydration, an id that differs between the server and the browser, or a prop that changes after the first draw | page of the Svelte library. An Astro component draws 1 time |

## Steps

1. Write the fault in 1 sentence: what does the user see when it breaks?
2. Pick the layer in the table above. Read the `AGENTS.md` of its folder.
3. Take the expected value from the spec, the rule or the token. Do not copy it from a run of the code.
4. Write the test. Its name says the outcome for the user.
5. Run only this layer, with the commands below. The test must pass.
6. Put the fault in the source. Run the test again. It must fail, and its message must name the fault.
7. Take the fault out with your editor. Run `git diff` to make sure that the source is the same as before.
8. If no test found this fault before, add it to the file `scripts/faults-<layer>.mjs` that holds its layer (`scripts/AGENTS.md` lists them). Then run `make test faults FAULTS=<id>`. The component must still draw with the fault. If the fault stops it, the check proves nothing and fails.
9. If the look of a story changed, run `make test visual-update` and look at each changed image.
10. Run `make check`.

## Rules

- **Real pointer.** `userEvent.hover` of a story sends simulated events. They do not turn on `:hover` or `:active`. Use `hover()` and `mouse.down()` of Playwright in the page layer.
- **The result, not the text of a rule.** A test that reads the CSS rule passes when another rule wins. Read the computed style. Read the text of a rule only for a state that no layer can turn on.
- **Two states that differ.** A test of a part inside a part needs a fixture where the inner state and the outer state differ. With equal states, a swap does not show.
- **Each count.** If a layout changes with the number of items, test each number that has its own rule.
- **An image that shows it.** The image is made after `play` ends. If `play` closes the part again, the image shows nothing. Add a story that ends in the state.
- **A token by its name.** Read a token with `tokenRgb`, `tokenOf` or `colourOf` of `test-kit`. They stop on a name that does not exist. A bare `var(--name)` gives the inherited colour, so a typing error passes.
- **No fixed time.** Wait for a frame, an event or the end of a transition. Never wait for a number of milliseconds.
- **No skip.** Skip a test only for a browser that does not have the feature, and name the reason in the skip.

## Run 1 layer

| Layer | Command |
|---|---|
| core, tokens, css | `pnpm --filter @odere-pro/ui-components-kit-<package> exec vitest run <part of the file name>` |
| render | `pnpm --filter @odere-pro/ui-components-kit-<library> exec vitest run --project unit <Name>` |
| story | `A11Y_MODE=light pnpm --filter @odere-pro/ui-components-kit-<library> exec vitest run --project stories-light components/<Name>/` |
| measure | `make test measure LIBRARY=<library>` |
| page | `make pkg fixture LIBRARY=<library>`, and `make pkg fixture-webkit LIBRARY=<library>` for the engine of Safari |
| image | `make test visual LIBRARY=<library>`. It needs Docker |
| known faults | `make test faults`, or `make test faults FAULTS=<id or layer>` |

## If a test fails

1. Read the message. "Unable to reach Astro rendering server" means that the machine is under load.
2. Run the failed file again, alone. Report both results.
3. If it passes alone, run the full check again when the load is lower. Do not make a limit longer and do not add a retry.
4. If it fails alone, it is a fault. Correct the cause, not the test.
