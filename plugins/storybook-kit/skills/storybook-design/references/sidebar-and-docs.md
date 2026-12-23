---
description: "Storybook facts that a story plan needs: names, sidebar groups and order, the docs page, whole screens, modes and widths."
tags: [reference, storybook-kit]
timestamp: 2026-12-23T12:00:00Z
---

# Facts for a story plan

Bottom line: the title gives the place in the sidebar, the export gives the name, and the first story opens the docs page.

The pages SB-461 to SB-469 were read on 2026-12-23 and had version 11.1.

## Names

- The export name becomes the display name in start case: `someName` shows as `Some Name`. Set `name` in the story for a different text. [SB-466]
- One story shows one concept or one use case. A story with many sizes and variants is too broad. [SB-467]
- Without `title`, Storybook takes it from the file path. A meta `id` keeps links stable after a rename. [SB-224]

## Groups in the sidebar

- A `/` in `title` makes a group, such as `Design System/Atoms/Button`. A `|` makes no group. [SB-462, SB-224]
- The first level shows as a section heading that does not close. Set `sidebar.showRoots` to `false` in the manager to get a folder. [SB-461]
- A component with 1 story shows as 1 item when the story name is the same as the last part of `title`. [SB-463]

## Order in the sidebar

- With no setting, the stories have the order in which Storybook imports them. [SB-464]
- `storySorts` in main sets the order. An array such as `['Intro', 'Pages', ['Home', 'Login'], 'Components']` also orders the second level. [SB-182]
- A `'*'` in that array is the place for each group that the array does not name. [SB-464]

## The docs page

- The `autodocs` tag makes a docs page for a component. `!autodocs` removes it. [SB-201]
- The template in the docs has this order: title, subtitle, description, first story, controls, then the stories. The default page is similar. [SB-465]
- The first story in the file is the primary story of that page. [SB-465]
- The description of a component is the JSDoc comment above the component or above the meta. If both exist, the meta wins. [SB-469]
- A JSDoc comment above a story says why to use it, not what it shows. [SB-468]
- A free MDX page (Markdown with components) has `<Meta title="..." />` and belongs to no component. [SB-203]

## Whole screens and flows

- Build a page from components that take their data as args. Compose its args from the args of the child stories. [SB-240]
- A connected page needs mocks for its modules, its network and its providers. [SB-240]
- A `play` function takes the user steps of a flow. It receives `canvas` and `userEvent`. [SB-229]

## Modes and widths

- `globals` on a story selects a value, such as a theme, and locks that control in the toolbar. [SB-194]
- Select a width with `globals: { viewport: { value: 'mobile1', isRotated: false } }`. [SB-191]
- The default widths are `mobile1`, `mobile2`, `tablet` and `desktop`. [SB-192]
- One test project for each theme multiplies the test count. [SB-340]

## Stories that do not show in the sidebar

- A story with `!dev` and `autodocs` shows only on the docs page. [SB-225]
- An example for the docs can use that form, so the sidebar keeps only the states. [SB-225]
