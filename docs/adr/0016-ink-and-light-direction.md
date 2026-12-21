---
description: "Decision record: the look of the library is the direction One field of light, which the owner chose on board R-7."
tags: [adr, docs]
timestamp: 2026-12-21T12:30:00Z
---

# ADR 0016: Use the direction One field of light

Bottom line: The library will use the direction that the owner chose on board R-7. It is ink on paper with the calm body of Ma. A soft ink mesh sits behind the page title, and a glow shows only while an agent works. [docs/design](../design/README.md) holds each rule.

## Status

Accepted on 2026-12-21. This record follows [record 0010](0010-design-from-references.md) and [record 0011](0011-owner-in-the-loop-for-references.md).

## Context

Record 0010 says that no colour, font, icon set or scale becomes the default theme before the owner picks a direction. Boards R-2 to R-6 gave the palette, the type, the icons and the motion. Some liked trends went against ink on paper: the AI glow, liquid glass, bento tiles and dark first. The light seal `#C23B22` looked like the error colour, and the 2 seals looked like 2 colours. Board R-7 showed these choices on the same real components in 5 rounds.

## Decision

- The look will be F2, "One field of light", with the B1 second button, the S3 seal and the W2 button label.
- The seal will be `#BD4D00` in light mode and `#D96629` in dark mode. Both have a hue of 45°, 19° from the error colour.
- The mesh will appear only behind the page title. The agent glow will appear only around the composer while an agent works. The library will have no glass and no bento tiles.
- Text will use Geist 300 for the page title, the lead and the figures, and Geist 450 for button labels, with greyscale smoothing.
- Rows will be 55 px by default. An error will always show its icon and its word.
- Both modes will be first-class, and the app will follow the system.

## Consequences

- The token work of phase 3 can start from [colour.md](../design/colour.md), [type.md](../design/type.md) and [layout.md](../design/layout.md). [Record 0017](0017-design-docs-follow-the-guide.md) moved the rules to these files.
- The light seal changes from `#C23B22` to `#BD4D00`. Each file that used the old seal now uses the new one.
- Board R-7 did not show 8 parts, for example the button states and the screen on a phone. The owner closed them on the same day, on the design overview. [direction.md](../references/direction.md) lists them.
- A new look needs a new record that marks this record as `Superseded`.

Back to the [index of the records](README.md).
