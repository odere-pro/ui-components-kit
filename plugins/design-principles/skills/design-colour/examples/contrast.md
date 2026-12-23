---
description: "Example run of the contrast command for the skill design-colour."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Example: `python3 -m ui_principles.contrast --pairs tests/fixtures/palette-pairs.txt`

A test runs `python3 -m ui_principles.contrast --pairs tests/fixtures/palette-pairs.txt` from the plugin folder. It compares the output with this page.

```text
PASS 16.54:1, needs 4.5:1: light text on ground: #1c1f23 on #ffffff
PASS 15.02:1, needs 4.5:1: light text on raised: #1c1f23 on #f3f4f6
PASS 6.16:1, needs 4.5:1: light muted on ground: #5b626b on #ffffff
PASS 5.60:1, needs 4.5:1: light muted on raised: #5b626b on #f3f4f6
PASS 6.09:1, needs 4.5:1: light link on ground: #1f5fbf on #ffffff
PASS 5.53:1, needs 4.5:1: light link on raised: #1f5fbf on #f3f4f6
PASS 6.09:1, needs 4.5:1: light text on accent: #ffffff on #1f5fbf
PASS 6.53:1, needs 4.5:1: light danger on ground: #b3261e on #ffffff
PASS 5.93:1, needs 4.5:1: light danger on raised: #b3261e on #f3f4f6
PASS 3.57:1, needs 3:1: light edge on ground: #82888f on #ffffff
PASS 6.09:1, needs 3:1: light focus on ground: #1f5fbf on #ffffff
PASS 14.50:1, needs 4.5:1: dark text on ground: #e6e8eb on #15181c
PASS 12.69:1, needs 4.5:1: dark text on raised: #e6e8eb on #20242a
PASS 7.50:1, needs 4.5:1: dark muted on ground: #a2a9b2 on #15181c
PASS 6.57:1, needs 4.5:1: dark muted on raised: #a2a9b2 on #20242a
PASS 8.44:1, needs 4.5:1: dark link on ground: #8ab4f8 on #15181c
PASS 7.39:1, needs 4.5:1: dark link on raised: #8ab4f8 on #20242a
PASS 8.44:1, needs 4.5:1: dark text on accent: #15181c on #8ab4f8
PASS 7.96:1, needs 4.5:1: dark danger on ground: #f2948c on #15181c
PASS 6.97:1, needs 4.5:1: dark danger on raised: #f2948c on #20242a
PASS 4.28:1, needs 3:1: dark edge on ground: #767d86 on #15181c
PASS 8.44:1, needs 3:1: dark focus on ground: #8ab4f8 on #15181c
contrast: 0 findings in 22 pairs
```

Exit code: 0.
