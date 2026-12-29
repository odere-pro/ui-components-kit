---
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

The Section has 2 new props. `number` puts a number before the title, such as "1.1 Install". `linkLabel` puts a Link with the sign `#` after the title, so a reader can copy the address of the Section. The sign shows with the pointer on the title and with the keyboard focus, and always on a device with no hover. Without the props, nothing changes.

Core has the new function `headingLink`, which gives the props of that Link.
