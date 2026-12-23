---
description: "Example run of the contrast command for the skill design-review."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Example: `python3 -m ui_principles.contrast --pairs tests/fixtures/invite-pairs.txt`

A test runs `python3 -m ui_principles.contrast --pairs tests/fixtures/invite-pairs.txt` from the plugin folder. It compares the output with this page.

```text
PASS 16.29:1, needs 4.5:1: body text: #202020 on #ffffff
FAIL 3.03:1, needs 4.5:1: note: #949494 on #ffffff
PASS 6.09:1, needs 4.5:1: button text: #ffffff on #1f5fbf
FAIL 1.67:1, needs 3:1: field edge: #c8c8c8 on #ffffff
contrast: 2 findings in 4 pairs
```

Exit code: 1.
