---
description: "The template of a changeset file."
tags: [skills, ds-release, template]
timestamp: 2026-12-21T12:54:24Z
---

# Template: a changeset file

Write the file in `.changeset/` with a short name in kebab case. Replace each field in angle brackets.

````markdown
---
'@odere-pro/ui-components-kit-<package>': <patch, minor or major>
---

<1 line for the changelog, in the words of the user of the package.>
````

- `patch`: a fix with no change to the public interface.
- `minor`: a new feature that keeps the old interface.
- `major`: a change that breaks the old interface.
