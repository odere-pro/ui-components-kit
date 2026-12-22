---
'@odere-pro/core': minor
'@odere-pro/css': minor
'@odere-pro/astro': minor
---

Add the Badge, the Kicker, the Lead, VisuallyHidden, the Link, the CopyButton and the ModeSwitch. Core gives `emptyText`, the problems of each contract, the copy and mode behaviours that bind each root once, and `mode.prePaint`. The filled Buttons keep their colours in print.

Changes that break a caller:

- The Link has no `variant` prop. Its prop `externalHint` is required when `external` is true.
- The CopyButton prop `fallback` is now `error`, and the new prop `errorLabel` is required.
- `copy.bindCopy(root, writer, options)` takes the copy root, and `copy.bindCopyButtons` binds each root of a page.
- `mode.bindModeSwitch` and `ModeEnv.doc` are gone. `mode.bindModeSwitches(root, env, options)` binds each `[data-ui-mode]` root.
