---
description: 'The measures of each story of the static Storybook: what they find, how to run them and how to read a finding.'
tags: [react, testing, storybook]
timestamp: 2026-12-26T17:07:00Z
---

# measure

**Bottom line:** `make test measure` opens each story of the static Storybook in Chromium and measures the page. A new story is in the check with no extra work.

## Why

A story test checks the values that its author thought of. An image test needs a correct baseline. This check needs neither: it looks for faults that are wrong in each component. It also reads the static Storybook, which is the one that people see on the published site. Record [0022](../../../docs/adr/0022-measure-each-story.md) gives the decision, and record [0027](../../../docs/adr/0027-run-the-measures-in-parts.md) tells why it runs in parts. The React library has its own copy, because the libraries share no code ([ADR 0028](../../../docs/adr/0028-separate-libraries-equal-output.md)).

## How

1. Run `make test measure`. It builds the static Storybook first.
2. To run 1 of the 4 parts of CI, run `make test affected TASKS=measure SHARD=1/4`. CI runs the parts at the same time, because 1 job for all is too slow. Each part gets a share of the stories.
3. To run 1 file again, run `pnpm --filter @odere-pro/ui-components-kit-react exec vitest run --config measure/vitest.config.ts stories`. The build must be new.
4. To run 1 story, add `-t <story id>`.
5. Read the finding: the width, the theme, the mode, the fault, the element and the text.
6. Correct the cause in the style or the component. Do not add an exception here.

| Test               | What it does                                                                                                                | What fails                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `stories.test.ts`  | Opens each story as shown, then at 320, 390, 768 and 1440 px in 2 themes and 2 modes                                        | Each fault of the table below, a console error or warning, a failed request                                                 |
| `walk.test.ts`     | Goes through all stories in 1 page, forward and back, as a click in the sidebar does                                        | A story whose size, colour or root differs from the same story in a new page                                                |
| `settings.test.ts` | Opens each story in forced colours. Puts a word of 53 letters in the free texts at 320 px. Sets the focus on a current Link | A text that the forced colours hide, a word that leaves its box, a line that bends                                          |
| `measures.test.ts` | Plants 1 fault of each sort in a page                                                                                       | A measure that does not find its fault                                                                                      |
| `controls.test.ts` | Changes a text of the first story of each story file, as Controls does                                                      | A page or a code panel that does not follow the change, a property with no control, a Dialog that closes, a part that stops |

| Fault                                                                      | Limit                                                                                                                      |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| The page scrolls sideways                                                  | 0 px                                                                                                                       |
| Text is cut, or spills out of its box                                      | 1 px at the side. At the top and the bottom, the free space of the line and 2 px                                           |
| Texts are over each other                                                  | 2 px wide and 40% of the height                                                                                            |
| The contrast is too low                                                    | 4.5:1, or 3:1 for large text (WCAG 1.4.3). A disabled part, also with `aria-disabled`, and its label do not count          |
| A control is too small                                                     | 24 px (WCAG 2.5.8). A Link in a sentence does not count. The target of a check box is its `label`                          |
| An icon has no size or is empty, an image did not load, a part has no size | 4 px for an icon, 1 px for a part. An icon is an outer `svg` with a `viewBox`: a bar and the line of a chart are not icons |
| A font did not load, a variable has no value                               | None                                                                                                                       |
| The story shows nothing                                                    | `stories.test.ts` names the stories that are empty by design                                                               |
| The axe check of the story fails                                           | None. Storybook writes this result to its channel only                                                                     |

## Speed

- `vitest.config.ts` makes some Vitest projects from 1 test file: 4 for `stories`, 4 for `settings`, 2 for `walk` and 2 for `controls`. `ownPart` gives each project its share of the stories. Vitest shards whole files, and a project with a file counts as 1 of them. `LongestFirst` starts the longest project first and gives each project to the shard with the least work. `seconds` in `FILES` is a rough length, and it decides only the order and the shard.
- `walk.test.ts` has 1 project for each direction. Do not cut a direction into parts: a story can change a story that comes much later.
- An `open` with `axe: false` does not run axe. `problems` then holds each other problem, but no axe violation.
- A behaviour starts when its part mounts, so no script loads after the end of a story. The measure waits for 2 frames only.
- Storybook waits 100 ms before the end of each story, and the processor does nothing in that time. Thus more pages than cores are faster here.

## Files

| Path           | Role                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| `page/`        | The measures. They run in the page, with no import from the tests             |
| `storybook.ts` | Starts the browser, opens a story, selects a story and waits until it is done |
| `site.ts`      | Serves `storybook-static` and lists the ids of the stories                    |
| `looks.ts`     | The widths, the themes and the modes                                          |
| `part.ts`      | The share of the stories that 1 project measures                              |

## Limits

`packages/react/TODO.md` holds the open items of this folder.

- A part that holds an empty live region has no size until its text comes, such as a closed Toast. It does not count. A live region with a hidden text counts.
- A frame that goes to a new page stops the requests of its old page. The live screens of the guide do that at each new look, so these requests do not count. An answer with 404 in a frame counts.
- After its `play`, Storybook waits up to 5 s for each animation that ends, such as the pulse of an AgentAura. `endMotion` ends these animations at that moment. The animation still runs in the `play`.
- A Storybook page in an `iframe` sends its events to the page around it. `hearNoFrame` keeps them out, because the end of a story in a frame looked like the end of the story itself.
- The measure loads each `iframe` of a story, also one with `loading="lazy"`, and waits until the story in it ends. A live screen takes its height from that story.
- After a new width, the measure waits for 2 frames. A script that follows the width with a `ResizeObserver` and an animation frame has set its size then.
- The computed style in forced colours looks correct also when the text is hidden. Chromium draws a block in the page colour behind each text, unless the element has `forced-color-adjust: none`. The measure counts with that block.
- The contrast measure skips a text on a background image or a gradient. It does not measure an icon, a border or a focus ring. The story tests of each component do.
- The forced colours measure reads texts only. It does not see a border, a focus ring or an icon.
- The text of a pseudo-element, a placeholder and the value of a field are not read.
- The contrast uses the ground of the parents of a text. A part behind the text that is not a parent does not count.
- A text in a box with its own scroll, such as a wide Table, does not count as cut. A text that ends with "…" in a closed `details` does not count too, because the open entry shows all of it. The same is true for a text with `aria-hidden` when a part next to it holds the full text, such as the page name of the AppNav. The same is true for a text whose own `title` holds the full text, such as the label of a tab of the Tabs. A `title` with other words does not count.
- The check does not judge the look. The image test does.
