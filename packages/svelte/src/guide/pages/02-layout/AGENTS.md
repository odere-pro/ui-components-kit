---
description: 'The page Layout of the guide: how a live screen shows a story in a frame, how the switch changes each screen, and how the page measures a space.'
tags: [svelte, storybook, design, guide]
timestamp: 2026-12-23T12:00:00Z
---

# src/guide/pages/02-layout

**Bottom line:** the page shows complete screens as stories in an `iframe`, because a `Frame` reads its own width and each one has the main landmark of a page. The page Fonts uses `LiveScreen` too.

## Why

A picture of a screen goes old and cannot be used. A `Frame` inside the page would be a second main landmark, and it would take the width of the page and not the width of a phone.

## How

### LiveScreen

- It gives the `iframe` the full width of the screen, for example 1280 px, and scales it down to the space that it has. It never scales up.
- A screen that is scaled down is `inert`: its text and its controls are too small to use. The link "Open it alone" opens it in its real size. A screen in its real size works.
- `phoneWidth` is the width to use when the space is less than 600 px. Without it, a phone shows the desktop screen, but small.
- It follows the toolbar. A new theme or mode loads the story again with the new look.
- The attribute `data-loaded` and the event `guide:loaded` tell that the story is there.

- A test has no Storybook around its story, so the frame would show an error of the test server. The attachment of `LiveScreen` starts before the story does, so the image would not be stable. `holdLiveScreens()` of `src/test/live-screens.ts` keeps each frame empty in a test only. In Storybook, the screens work.

### The switch

- The switch writes the view to `data-guide-app` of the screen, then sends the event `guide:show`. The screen reads the attribute when its attachment starts, so a click before that moment is not lost.
- The screen sends `guide:shown` after each change. The switch then marks its button and changes the other screens.
- The stop button of the `Composer` shows the view "waits", and a sent message shows the view "works".

### The striped space

- `gaps.ts` measures the space between 2 parts and prints the number. The number comes from the page, not from the token, so a wrong space shows.
- It draws in an animation frame. A change inside the callback of a `ResizeObserver` makes the browser report a loop.

### Pitfalls

- A screen beside the page must name its landmarks in another way than the page does. The document screen says "of the guide" in each name.
- A test that stops the component scripts must bind each part that it uses. The buttons of a `ChangePreview` stay hidden until its behaviour binds.
- The play of a story that the reader opens does not call `stopComponentScripts()`. That call stops each attachment and nothing starts it again, so the screens and the switch stay dead in Storybook. In a test, `holdLiveScreens()` makes the call.
- Put a `Toc` in the slot `right` of a layout. On a phone, the bar at the top cuts a `Toc` in the slot `left`.
- A code block is text, so no type check reads it. `code.test.ts` compiles each block of `code.ts` and `01-principles/start-code.ts` and checks its imports, but it does not check the props. When a prop changes, put each block in a page of a SvelteKit app and run `svelte-check`.

## Files

| Path                                                                           | Role                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `Layout.svelte`                                                                | The page and its sections                               |
| `Choose.svelte`, `code.ts`, `code.test.ts`                                     | Which layout to take, with its code and the check of it |
| `Columns.svelte`                                                               | The 13 columns and the splits                           |
| `Space.svelte`, `SpaceSteps.svelte`, `SpaceStep.svelte`, `gaps.ts`, `gaps.css` | Each space on real components                           |
| `Screens.svelte`, `agent-switch.ts`                                            | The complete screens and the switch                     |
| `LiveScreen.svelte`, `live-screen.ts`, `live-screen.css`                       | A story in a frame                                      |
| `AppScreen.svelte`, `AppWork.svelte`, `app-view.ts`, `app-data.ts`             | The app screen and its 2 views                          |
| `DocumentScreen.svelte`, `ScreenStory.svelte`, `screens.css`                   | The document, and the story of both screens             |
