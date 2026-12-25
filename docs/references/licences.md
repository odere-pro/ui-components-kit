---
description: "The licence of each font, icon set and data set from a third party that the design library uses or proposes."
tags: [references, licences]
timestamp: 2026-12-20T21:10:00Z
---

# Licences

Bottom line: each font, icon set and data set from a third party has one row here. Add the row before the asset enters a category file or the repo. `make redline licences` fails when a tracked font file has no row. It also fails for a file in a `vendor/` or `third-party/` folder with no row.

## Rules

- Only an open licence is allowed: for example the licences with the Software Package Data Exchange (SPDX) names `OFL-1.1`, `MIT`, `Apache-2.0`, `ISC` or `CC0-1.0`.
- The first cell of a row is the path of the asset in the repo. If the asset is not in the repo yet, write `none yet`.
- Give the link to the licence text and to the source.
- Each font must have an open-source licence. The owner set this rule on 2026-12-20. `OFL-1.1` is on the licence list of the Open Source Initiative (OSI).
- Check the licence file in the source repository of the font, not only a catalogue page. Write the date of the check.
- Some licences name a Reserved Font Name. A changed version of that font, for example a subset, must not use that name.

## Assets

| Path in the repo | Asset | Kind | Licence | Licence text | Source | Added for |
|---|---|---|---|---|---|---|
| none yet | `dictionary-of-colour-combinations` 1.0.2: the colours and the 348 combinations of Sanzo Wada | data set | `MIT` | `LICENSE.md` in the npm package, checked 2026-12-20 | [GitHub repository](https://github.com/mattdesl/dictionary-of-colour-combinations), npm package of the same name | The washes on board R-2 and the colour board R-4 |
| `packages/css/fonts/geist` | Geist, the sans serif. `Geist-Variable.woff2` of the npm package `geist` 1.10.0, weights 100 to 900, not changed | font | `OFL-1.1`, no Reserved Font Name | [OFL.txt](https://github.com/vercel/geist-font/blob/main/OFL.txt), checked 2026-12-20. The `LICENSE.txt` of the npm package is the same `OFL-1.1` text, checked 2026-12-22. The package ships it as `packages/css/fonts/geist/OFL.txt` | [vercel/geist-font](https://github.com/vercel/geist-font), Google Fonts | Board R-3: the one font family for all text |
| `packages/css/fonts/fragment-mono` | Fragment Mono, weight 400: the latin and latin-ext subsets of the npm package `@fontsource/fragment-mono` 5.3.1 | font | `OFL-1.1`, no Reserved Font Name | [OFL.txt](https://github.com/googlefonts/fragment-mono/blob/main/OFL.txt), checked 2026-12-20. The `LICENSE` of the npm package is the same `OFL-1.1` text, checked 2026-12-22. The package ships it as `packages/css/fonts/fragment-mono/OFL.txt` | [weiweihuanghuang/fragment-mono](https://github.com/weiweihuanghuang/fragment-mono), the upstream of [googlefonts/fragment-mono](https://github.com/googlefonts/fragment-mono), Google Fonts | The font for code only. The owner chose it on 2026-12-21 |
| `packages/icons/src/icons.ts` | Fluent System Icons, `@fluentui/svg-icons` 1.1.348: 74 icons at 16 and 20 px, in the package as SVG strings | icon set | `MIT` | [LICENSE](https://github.com/microsoft/fluentui-system-icons/blob/1.1.348/LICENSE) at tag `1.1.348`, commit `b9d852d0c2b4d4a8e3c23873b83afae8964d74e1`, checked 2026-12-22. The package ships the text as `packages/icons/NOTICE.md` | [microsoft/fluentui-system-icons](https://github.com/microsoft/fluentui-system-icons), npm | Board R-5: the icon set of the library. The owner chose it on 2026-12-21 |
| none yet | JetBrains Mono, the first code font of the classic theme. No token names it and no font file is in the repo | font | `OFL-1.1`, no Reserved Font Name | [OFL.txt](https://github.com/JetBrains/JetBrainsMono/blob/v2.304/OFL.txt) of tag `v2.304`, checked 2026-12-22 | [GitHub repository](https://github.com/JetBrains/JetBrainsMono) | The classic theme (C-9). The owner chose the fonts of the library for classic on 2026-12-22, so it is not in the library |
| none yet | Paul Tol, scheme "Bright": 6 colours, hex values only | data set | `BSD-3-Clause` | Header of [tol_colors.py](https://sronpersonalpages.nl/~pault/data/tol_colors.py): "Copyright (c) 2022, Paul Tol", "License: Standard 3-clause BSD", checked 2026-12-22. The colour page states no licence | [Colour schemes](https://sronpersonalpages.nl/~pault/), note SRON/EPS/TN/09-002 | Board R-8, set B: a candidate set of chart series colours. The owner disliked it on 2026-12-22, so it is not in the library |
| none yet | Paul Tol, scheme "Muted": 6 of 9 colours, hex values only | data set | `BSD-3-Clause` | Header of [tol_colors.py](https://sronpersonalpages.nl/~pault/data/tol_colors.py): "Copyright (c) 2022, Paul Tol", "License: Standard 3-clause BSD", checked 2026-12-22. The colour page states no licence | [Colour schemes](https://sronpersonalpages.nl/~pault/) | Board R-8, set D: the chart series colours of rule C-7, owner verdict of 2026-12-22 |
