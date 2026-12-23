---
description: "A bad token change: a raw value in a component style."
tags: [skills, ds-token, example]
timestamp: 2026-12-21T12:54:24Z
---

# Bad example: a raw value in a component style

````css
.ui-button {
  background: #b91c1c;
}
````

Why it is bad:

- The style has a raw colour. A style reads only `--ui-*` variables (DS-3).
- The token file did not change, so the theme and the modes do not know the value.
- The contrast test cannot check a value that is not a token.
