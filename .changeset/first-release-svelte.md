---
'@odere-pro/ui-components-kit-svelte': minor
---

The first release: the Svelte 5 components of the design library, for Svelte 5.57 or newer and for SvelteKit.

- It has the same components, props, events and HTML as `@odere-pro/ui-components-kit-astro`. A slot is a snippet with the same name, and the default slot is `children`.
- Import each component from its own path, such as `@odere-pro/ui-components-kit-svelte/Button.svelte`. Each component imports its own style.
- A component draws on the server and in the browser with the same ids, and it follows a prop that changes.
- A component throws an error with a message when its props have a problem.
