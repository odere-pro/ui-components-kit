---
description: "The check that each story of Astro, Svelte and React behaves the same with the keyboard and the mouse."
tags: [testing, storybook, parity]
timestamp: 2026-12-26T23:40:00Z
---

# walk

**Bottom line:** `make test walk-parity` uses each story of the 3 libraries with the keyboard and the mouse, and compares the page after each step. `STORY=<piece of a story id>` walks only these stories.

## Why

The HTML check and the page check compare a page at rest. This check compares what the page does: the focus, the states, the values, the texts, the places and the scroll.

## How

| File | Role |
|---|---|
| `run.ts` | Serves the 3 static Storybooks, walks the stories and prints each difference |
| `moves.ts` | The 2 walks, with 25 stops or less. The keyboard walk presses Tab, then the keys of the control. The mouse walk points at each control, clicks it and presses Escape. Both also use the first control that a press opens |
| `state.ts` | Moves the clock by 1 s, ends the motion, and reads the page as lines |
| `compare.ts` | Walks 1 story in each library at the same time and gives the first difference of each walk |
| `exceptions.ts` | Lists each story that must differ, with its reason. A listed story that is equal fails the check. `sometimes` marks a story whose own play test ends at another moment in each run |
| `compare.test.ts` | Small sites with 1 fault each. The walk must find the fault |

- Astro is the base. A line of the output gives the library, the story, the walk, the step and the 2 values.
- The check stops at the first difference of a walk, because each later step can differ for the same reason.
- A press can open a control that is out of view. The mouse walk scrolls to it and waits until the page rests before it clicks. A click in the same moment as the scroll gave another current section in each run.
- The clock of the page stands still between the steps, so a timer cannot make a difference.
- The check reads only what a user meets: the role, the ARIA, the text that shows, the value, the place and the focus. The HTML check compares the other attributes and has the list of the exceptions.
- A page of the guide shows the code of its own framework, so its parts stand at other heights. There the check compares only what each step changes, with no places and with no mark of the current section. The exceptions of `src/react-guide-exceptions.ts` count here too.
- A story of the guide with the tag `!dev` is only a test. Its test binds the scripts by hand, so the check leaves it out.
- After the test of a story, the check sends `astro:page-load`. Svelte and React start their scripts again by themselves.
- An id in the ARIA becomes the number of its element, because each library makes its own ids.
- The walk keeps its marks in the window, not on the elements. A part can take an unknown attribute out when it shows a new page.
- A press on a link to another page or on a submit button does not leave the story.
- A page has 30 s to start its story (`WAIT`). A test of `compare.test.ts` has 2 times as long. With an equal limit the test ended first, and no message told which call stood still.
- The walk does not type a long text, drag, or change the props. The tests of each library do this.
