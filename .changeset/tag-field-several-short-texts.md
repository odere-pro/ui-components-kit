---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

New component TagField: 1 form field where the user adds several short texts and removes each one with a press. The form sends each entry with the same `name`. `suggestions` gives the field the list of the Autocomplete. The page can refuse a change with `preventDefault()` on `addEntry` and `removeEntry`, and `entryList.setEntries` sets the list later.
