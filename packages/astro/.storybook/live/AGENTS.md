---
description: 'The browser renderer of the static Astro Storybook: how a change in Controls shows with no server, and the check that it draws the same HTML as Astro.'
tags: [astro, storybook]
timestamp: 2026-12-25T23:30:00Z
---

# live

**Bottom line:** on the published Storybook, a change in Controls renders the component again in the browser. The build stops when 1 story is not equal to the HTML of Astro.

## Why

Astro renders on a server, and the published site has none. The framework saves the HTML of each story, so a change in Controls had no effect. The Astro container also runs in a browser, so the build makes a bundle of it with each component.

## How

1. `storybook build` saves the HTML of each story and its render request.
2. `build.ts` makes the bundle `astro-live/` with `bundle.ts`.
3. `build.ts` renders each request with that bundle in Node. `saved.ts` compares the result with the HTML of Astro.
4. `build.ts` writes 1 file for each story in `astro-stories/`, and removes the file with all stories.
5. In the browser, `renderer.ts` shows the saved file. It loads the bundle at the first change in Controls.

| File | Role |
|---|---|
| `build.ts` | The step after `storybook build` |
| `bundle.ts` | The Vite build of the bundle |
| `plugins.ts` | The Vite plugins: no server code in the bundle, a small Astro manifest, and `renderer.ts` in place of the static renderer |
| `entry.ts`, `StoryNode.astro` | The bundle: it renders 1 request |
| `saved.ts` | The check, and the built file of each script |
| `renderer.ts` | The renderer in the page |
| `edited.ts` | If the values of a story differ from its start values. `preview.ts` writes it |
| `next-draw.ts` | Runs a function after the page has the new HTML. The loading note of the framework does not count: it comes into the same root when a render takes more than 200 ms |
| `story.ts` | The paths, and the split of the HTML in markup, styles and scripts |

## Rules

- The check counts a generated id by its place in the story, because the number depends on the stories before it.
- A new part can come with a change, such as a Copy button. Then `renderer.ts` adds the built script of that part from `astro-live/scripts.json`.
- After a change, the scripts bind again through the page events of Astro: `astro:before-swap`, then `astro:page-load`.
- `../keep-open.ts` opens a Dialog or a Popover again after the new HTML comes.
- `measure/controls.test.ts` changes a text of each story on the static site, in both libraries.
- The bundle uses the `worker` version of a library where there is one, because Node also runs it.
- `pnpm run storybook` does not use this folder. There the render server of Astro answers.
