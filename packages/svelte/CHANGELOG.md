# @odere-pro/ui-components-kit-svelte

## 0.4.0

### Minor Changes

- 21ea86a: The first release: the Svelte 5 components of the design library, for Svelte 5.57 or newer and for SvelteKit.
  
  - It has the same components, props, events and HTML as `@odere-pro/ui-components-kit-astro`. A slot is a snippet with the same name, and the default slot is `children`.
  - Import each component from its own path, such as `@odere-pro/ui-components-kit-svelte/Button.svelte`. Each component imports its own style.
  - A component draws on the server and in the browser with the same ids, and it follows a prop that changes.
  - A component throws an error with a message when its props have a problem.

### Patch Changes

- 1d82f29: ChangePreview, ReviewPanel and InlineDiff ask again when your app gives them a new change after a decision of the user. An equal change keeps the decision. The text of the MultiSelect always equals the boxes that the form sends.
- Updated dependencies [7f0912a]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [c81910a]
- Updated dependencies [75c3cc8]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [6679a6a]
- Updated dependencies [6679a6a]
- Updated dependencies [92043fe]
- Updated dependencies [6679a6a]
- Updated dependencies [e5deb89]
- Updated dependencies [d7f7a3e]
- Updated dependencies [92043fe]
- Updated dependencies [75c3cc8]
- Updated dependencies [c81910a]
- Updated dependencies [0463f46]
- Updated dependencies [0463f46]
- Updated dependencies [0463f46]
- Updated dependencies [e5deb89]
- Updated dependencies [a92a94b]
- Updated dependencies [92043fe]
- Updated dependencies [a92a94b]
- Updated dependencies [92043fe]
- Updated dependencies [e5deb89]
- Updated dependencies [c81910a]
- Updated dependencies [92043fe]
- Updated dependencies [ade3b8f]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [92043fe]
- Updated dependencies [bd5f937]
- Updated dependencies [a92a94b]
- Updated dependencies [cd9180a]
- Updated dependencies [92043fe]
- Updated dependencies [92043fe]
- Updated dependencies [187f6a7]
- Updated dependencies [e5deb89]
  - @odere-pro/ui-components-kit-core@0.4.0
  - @odere-pro/ui-components-kit-css@0.4.0
  - @odere-pro/ui-components-kit-icons@0.4.0
  - @odere-pro/ui-components-kit-markdown@0.4.0
