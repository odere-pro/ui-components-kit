---
description: "The taste profile of the owner: each reference the owner liked, disliked or wants, with the reason, board by board."
tags: [references, taste, research]
timestamp: 2026-12-20T21:10:00Z
---

# Taste profile

Bottom line: the owner chose one style: sumi-e ink wash and ma (negative space). Ink on rice paper is the direction, and dark mode is its inverse. Empty space carries the layout, and one accent of English Red marks the important thing like a seal. Each board adds verdicts to this file. The researcher reads this file before each board.

## How to read this file

- The verdict "like" means that the reference can enter the design direction.
- The verdict "want" means that the owner wants this property, but not this reference as it is.
- The verdict "dislike" means that the direction must avoid this property. The category file lists it under "Avoid".
- Only the owner gives a verdict. An agent records it and never adds one.

## Owner decision of 2026-12-20: one style, ink on paper

The owner chose one style and showed a reference screenshot of a dark documentation page for its layout and tones. Later the same day the owner said: "Ink on paper is direction here". So light mode is the primary mode. The screenshot stays outside the repo. This file describes its look only.

| Decision | What it means |
|---|---|
| One style: sumi-e ink wash and ma | Ink tones on paper, the subject reduced to its core, and empty space that carries the layout |
| Ink on paper is the direction | Light mode is primary: ink `#0D0D0D` on rice paper `#F5F4F0`, with a contrast of 17.66:1. Dark mode is the inverse |
| Swiss style is not a second style | Only its grid discipline stays, as a layout rule: columns, alignment and 1 px lines |
| One strong accent | Vermilion `#C23B22`, used like a seal: small, rare and on the most important mark |

### The look of the reference

- 3 columns: a narrow navigation on the left, a table of contents on the right, and a wide, quiet centre column.
- The side columns use the darkest ink. The centre is one step lighter.
- Much empty space, 1 px lines and no ornament. No brush texture.
- Small labels in uppercase with wide letter spacing.
- A sans serif for headings and text.
- Panels that need a role get a wash: a low-saturation tint, not a colour.

### Ink tones sampled from the reference

These tones are one candidate for the dark inverse (card I2 on board R-2). The colour board (R-4) builds the ramp from the owner's verdicts.

| Role | Value |
|---|---|
| Side columns (darkest ink) | `#111111` |
| Page | `#171717` |
| Panel | `#1F1F1F` |
| Line and border | `#6D6D6D` |
| Secondary text | `#8F8F8F` |
| Heading text | `#F5F5F5` |

| Wash | Panel | Border |
|---|---|---|
| Green | `#212E25` | `#486B56` |
| Violet | `#2B2A33` | `#403D4E` |
| Red | `#362323` | not sampled |

## Seed: the owner's collection

The owner collected these references on 2026-12-20. Each item has the verdict "like", unless the decision above changed it. A board does not show them again.

### Art styles

| Reference | Verdict | What the owner takes from it |
|---|---|---|
| Sumi-e ink wash and ma ([Ma (negative space)](https://en.wikipedia.org/wiki/Ma_(negative_space)), [Ink wash design reference](https://chrislemke.github.io/website_designs/examples/Ink_Wash.html)) | like, the one style | Ink tones, the subject reduced to its core, and empty space that carries the layout |
| Swiss / International Typographic Style ([Swiss Grid, Poster House](https://swissgrid.posterhouse.org), [Swiss National Library](https://www.nb.admin.ch/snl/en/home/publications-research/dossiers/swiss-poster/international-style.html)) | want: the grid discipline only | A strict column grid and alignment. Not a second style |

### Palette seed

| Role | Value | Note |
|---|---|---|
| Ink | `#0D0D0D` | Text in light mode |
| Rice paper | `#F5F4F0` | The page in light mode |
| Vermilion | `#C23B22` | The one accent, used like a seal |

Vermilion on paper has a contrast of 4.84:1, so it passes for text. On a dark page it fails: 3.65:1 on `#0D0D0D` and 3.37:1 on `#171717`. The owner's palette picker uses `#E2583D` as its dark vermilion, with 5.27:1 on `#0D0D0D` and 4.86:1 on `#171717`. The colour board (R-4) confirms the dark seal with the owner.

### Product UIs

| Reference | Verdict | What the owner takes from it |
|---|---|---|
| [Linear](https://linear.app) | like | A calm interface, a dimmed navigation, and agent sessions with clear states |
| [Claude](https://claude.com), [Anthropic](https://www.anthropic.com) | like | A warm off-white page, near-black text and serif-led editorial pages |
| [iA Writer](https://ia.net/writer) | like | A focus mode, few controls, and AI text marked apart from the text of the user |

### Agent UI practices

The owner likes these practices. The file `agentic-ui.md` maps each practice to a component when task R-6 runs.

| Practice | Source |
|---|---|
| Show a preview of a change before the agent applies it | [Cursor](https://cursor.com) |
| Always label the agent as an agent | [Linear](https://linear.app/now/our-approach-to-building-the-agent-interaction-sdk) |
| Acknowledge the task at once | [Linear best practices](https://linear.app/developers/agent-best-practices) |
| Use 4 states only: working, waiting for input, error, done | [Linear agent interaction](https://linear.app/developers/agent-interaction) |
| Tell the state in words, not with a spinner | [Smashing Magazine](https://smashingmagazine.com/2026/05/practical-interface-patterns-ai-transparency/) |
| Keep the progress log apart from the conversation. Collapse it, and let each step open | The owner |
| Keep the work log short: files read, changes, commands and time | [Conductor](https://www.conductor.build/workflows/run-parallel-claude-codes) |
| Show a diff inline where the change is, with accept and reject | [Zed](https://zed.dev/docs/ai/agent-panel) |
| Never ask for approval twice. A commit of the changes closes the review | [Zed](https://zed.dev/releases/preview?b=56) |
| Give each task its own workspace, branch, diff and review step | [Conductor](https://www.conductor.build/docs) |
| Mark AI text apart from the text of the user | [iA Writer](https://ia.net/writer) |

## Owner tools

| Tool | Use |
|---|---|
| Sanzo Wada palette picker, a private artifact of the owner | The colour board (R-4) uses it. It shows the 348 combinations of Sanzo Wada, checks the contrast of each pair, previews a palette on an agent card and keeps a shortlist. It loads the npm data set `dictionary-of-colour-combinations` 1.0.2, MIT licence, recorded in [licences.md](licences.md). Its light tokens give the muted text `#66665F` and the line `#DCDBD4` |

## Open questions for the boards

Board R-7 answered the open questions of the boards on 2026-12-21. [direction.md](direction.md) gives each answer.

The owner closed the last question, the spacing steps, the padding rule and the borders, on the design overview on 2026-12-21.

## Board verdicts

Each board adds one section here when the owner gives the verdicts.

### Board R-2: data, density and the dark inverse (2026-12-20)

The owner marked 10 specimens in ink on paper. The owner gave 9 likes and 1 dislike, with no reasons. The category file is [products.md](products.md).

| Card | Specimen | Reference | Verdict |
|---|---|---|---|
| D1 | Grey bars, one bar in vermilion | [Datawrapper colour guide](https://www.datawrapper.de/blog/colors-for-data-vis-style-guides) | like |
| D2 | A 1.25 px ink line on hairline guides, one vermilion dot on the last value | [Observable Plot](https://observablehq.com/plot/marks/line) | like |
| D3 | A sparkline inside a sentence, a side note in the margin | [Tufte CSS](https://edwardtufte.github.io/tufte-css/) | dislike |
| D4 | A stat row: large tabular figures, monospace labels, 1 px column lines | [Swiss Grid, Poster House](https://swissgrid.posterhouse.org) | like |
| N1 | Table rows of 28 px | [Carbon data table](https://carbondesignsystem.com/components/data-table/usage/) | like |
| N2 | Table rows of 40 px | [Primer DataTable](https://primer.style/components/data-table) | like |
| N3 | Table rows of 56 px | [Primer DataTable](https://primer.style/components/data-table) | like |
| I1 | Dark inverse: paper text on ink `#0D0D0D` | The palette seed | like |
| I2 | Dark inverse: the tones of the reference screenshot | The reference screenshot | like |
| I3 | Dark inverse: the dark tokens of the palette picker | The palette picker of the owner | like |

What the verdicts mean for the direction:

- Charts use grey ink for context and vermilion for one mark only.
- Numbers stand in their own row or chart, not inside a sentence. Margin notes are not part of the style.
- Tables offer 2 row heights. The owner chose 34 px and 55 px on 2026-12-21, in place of 28, 40 and 56 px. See the owner rules below.
- The 4 agent states use washes from Sanzo Wada combinations No. 137 and No. 152, with ink text. The owner liked the 3 cards that show them. Board R-4 confirms the washes.
- The owner liked all 3 dark inverses. Board R-4 asks which one is the default.

### Board R-3: type (2026-12-20)

The owner marked 11 fonts. Each font was set in ink on paper at the sizes of the library. The category file is [type.md](type.md).

| Card | Font | Role | Verdict |
|---|---|---|---|
| S1 | Inter | sans | dislike |
| S2 | IBM Plex Sans | sans | dislike |
| S3 | Geist | sans | like |
| S4 | Instrument Sans | sans | want |
| M1 | JetBrains Mono | mono | dislike |
| M2 | IBM Plex Mono | mono | dislike |
| M3 | Geist Mono | mono | like |
| M4 | Fragment Mono | mono | like |
| R1 | Source Serif 4 | serif | like |
| R2 | Newsreader | serif | dislike |
| R3 | Literata | serif | dislike |

The owner also said: "Font licensing is important I want to be source it will have opesource licence". So each font of the library must have an open-source licence, checked in its source repository. [licences.md](licences.md) holds this rule.

What the verdicts mean for the direction:

- Geist is the sans for headings, text, tables and buttons.
- The library has a serif: Source Serif 4, for long reading only. The one-family rule of 2026-12-21 replaces this line.
- The monospace is Fragment Mono. The owner chose it on 2026-12-21, after the design overview.
- The owner wants the quiet, editorial feel of Instrument Sans, but not the font. Board R-7 shows how Geist gets that feel.

### Board R-4: colour (2026-12-21)

The owner answered 4 questions with 12 specimens. Code computed the contrast of each pair. The category file is [colour.md](colour.md).

| Card | Specimen | Verdict |
|---|---|---|
| A1 | Light greys: ink mixed into paper, like ink diluted in water | like |
| A2 | Light greys: the tokens of the palette picker | dislike |
| A3 | Light greys: neutral greys with no warmth | dislike |
| B1 | Dark seal `#E2583D` from the palette picker | dislike |
| B2 | Dark seal `#D96629`, English Red of Sanzo Wada | like |
| B3 | Dark seal `#F15A30`, Peach Red of Sanzo Wada | dislike |
| C1 | State washes from Sanzo Wada No. 137 and No. 152 | dislike |
| C2 | State washes from Sanzo Wada No. 283 and No. 274: earth pigments | like |
| C3 | State washes from Sanzo Wada No. 223 and No. 188: pale tints | dislike |
| D1 | Dark mode: ink stone, `#0D0D0D` page | dislike |
| D2 | Dark mode: the tones of the reference screenshot | like |
| D3 | Dark mode: the dark tokens of the palette picker | dislike |

What the verdicts mean for the direction:

- Light greys are ink diluted in paper. They are warm, because the paper is warm.
- The dark seal is English Red `#D96629`. It is more orange than the light seal, like cinnabar seal paste.
- The 4 agent states use earth pigments: Olympic Blue, Dark Citrine, Ochre Red and Chromium Green.
- The default dark mode uses the reference tones: side column `#111111`, page `#171717`, card `#1F1F1F`. The owner keeps no second dark theme.
- The owner disliked the picker tokens (A2) and the picker seal (B1), but liked a Sanzo Wada colour for the seal. So the palette picker stays a tool, not a source of fixed tokens.

### Owner rules after the design overview (2026-12-21)

The owner looked at the first design overview and gave 2 rules.

| Rule | Words of the owner |
|---|---|
| One font family for all text. A monospace only for code | "Make sure you use one font family for the text context except code, no need to mix font types" |
| The golden ratio sets the spacing, the grid, the layout and the type sizes | "Have you design paddings (using golden rule)? grids? layouts? titles sections text types (sizes, text styles, also use (using golden rule))" |

What the rules mean for the direction:

- Geist sets headings, text, labels, tables and buttons. Source Serif 4 leaves the library.
- Spacing uses the Fibonacci numbers 3, 5, 8, 13, 21, 34, 55, 89 and 144. Each step is close to 1.618 times the step before it.
- The body text is 16 px with a line height of 26 px (16 × 1.618).
- The type scale uses golden steps (×1.618): 13, 16, 26, 42 and 68 px. The owner chose it on the design overview on 2026-12-21. [../design/type.md](../design/type.md) has each role.
- Table rows are 34 px (compact) and 55 px (comfortable), 2 Fibonacci numbers. The owner chose them on the design overview on 2026-12-21.
- The layout grid has 13 columns. A split of 5 and 8 columns gives the golden ratio, because 8 ÷ 5 = 1.6.

### Owner verdicts on the design overview, round 2 (2026-12-21)

The owner looked at the headings, the lead and the spacing inside components, and gave these verdicts.

| Verdict | Words of the owner |
|---|---|
| Fragment Mono is the font for code | "Code only fragment mono" |
| Golden steps only: 13, 16, 26, 42 and 68 px | "type family golden only" |
| 4 heading levels. H5 and H6 use the H4 style. All 4 headings use one case | "h1-h4 only every thing below is like h4, all h1 - h4 are teh same or all caps or none" |
| Padding inside components is small and follows the golden ratio. A border must not change the size of a component | "make sure inner paddings are minimalitic, work with each other, follow the golden rule also, keep in mind border add height and width, that should not brake design and consistency" |
| The library gets borders and rounded corners like iOS | "also think and design borderes and rounded borders, similar to iOS borderes" |

What the verdicts mean for the direction:

- [../design/type.md](../design/type.md) has the size of each heading. The lead is 26 px in a light weight, so it does not look like the body.
- Geist Mono leaves the library.
- The design overview shows the heading case, the padding, the borders and the corners as proposals.

### Owner verdicts on the design overview, round 3 (2026-12-21)

The owner compared both heading cases and both corner shapes with the switches on the design overview.

| Verdict | Words of the owner |
|---|---|
| No heading uses capitals | "no caps" |
| Corners are continuous, like iOS: 5, 8, 13 and 21 px | "continue like iOS" |

[../design/type.md](../design/type.md) has the heading rule. [../design/component-rules.md](../design/component-rules.md) has the corners.

### Board R-5: icon sets (2026-12-21)

The owner gave a verdict on 10 icon sets. Each set showed the same 8 icons in the palette of the owner, at 21 px and 16 px, in light mode and dark mode. The category file is [icons.md](icons.md).

| Card | Set | Verdict |
|---|---|---|
| I1 | Lucide, a stroke set, shown with a 1 px line | like |
| I2 | Tabler, a stroke set | dislike |
| I3 | Iconoir, a stroke set | dislike |
| I4 | Heroicons outline, a stroke set | dislike |
| I5 | Mynaui, a stroke set | dislike |
| I6 | Phosphor, light weight, filled shapes with round ends | dislike |
| I7 | Fluent System Icons, 20 regular, filled shapes with round ends | like |
| I8 | Bootstrap Icons, filled shapes with round ends | dislike |
| I9 | Carbon, filled shapes with square ends | like |
| I10 | Material Symbols, weight 300, filled shapes with square ends | dislike |

| Words of the owner |
|---|
| "also it feels that there is not all icons present in here, the screen short I have shared in screenshots are just refences to spot the problem of absent icons" |

What the verdicts mean for the direction:

- The owner liked one set from each group: a stroke set, a set with round ends and a set with square ends.
- 8 icons do not show if a set has all the icons that the library needs. Round 2 of the board shows 65 icons for each liked set: the 29 icons of the screenshots of the owner, and 36 common icons.
- All 3 liked sets have all 65 icons.

Round 2 showed the 65 icons of each liked set. The owner chose one set.

| Card | Set | Verdict |
|---|---|---|
| F1 | Lucide, 65 icons with a 1 px line | dislike |
| F2 | Fluent System Icons, 65 icons, 20 regular | like |
| F3 | Carbon, 65 icons | dislike |

- The library uses Fluent System Icons, the regular style.

### Board R-6: web trends (2026-12-21)

The board showed 12 web trends of 2025 and 2026, each drawn in the palette of the owner. The category file is [trends.md](trends.md).

| Card | Trend | Verdict |
|---|---|---|
| T1 | Short, quiet micro-interactions: a button that shrinks when you press it | dislike |
| T2 | Motion driven by scroll: a hairline reading bar | like |
| T3 | View transitions between pages: a 0.5 s fade, and the card title moves into the heading | dislike |
| T4 | Large editorial type | like |
| T5 | Bento grids | like |
| T6 | Editorial grid and white space: uneven columns | dislike |
| T7 | Human-made imagery | like |
| T8 | Mesh gradients, grain and the AI glow | like |
| T9 | Liquid glass | like |
| T10 | Dark first | like |
| T11 | Chat next to a work surface | like |
| T12 | Agent status surfaces | like |

| Words of the owner |
|---|
| "Short, quiet micro-interactions I do not like proposed options, look how it is implemented in claude desktop, higlights, animation, scrolls, transitions between pages" |
| "Human-made imagery - Human craft, toned to ink, with grain is better" |

Round 2 showed 12 motion options in 4 groups. Each option used a timing from the style sheets of the Claude app.

| Card | Option | Verdict |
|---|---|---|
| M1 | Hover fill at once, 0 ms | dislike |
| M2 | Hover fill that fades in 150 ms | like |
| M3 | Buttons of a message that fade in on hover | dislike |
| M4 | New messages rise 10 px and fade in, 200 ms | like |
| M5 | Menus grow from 92% with a small overshoot, 450 ms | like |
| M6 | A shimmer on the words of the working step, 2 s | like |
| M7 | Smooth scroll to a target | like |
| M8 | Instant scroll to a target | dislike |
| M9 | The log follows the newest line while text streams in | dislike |
| M10 | Cross-fade between views, 250 ms | dislike |
| M11 | The page grows from the card, 120 ms | dislike |
| M12 | Instant page swap | like |

| Words of the owner |
|---|
| "missing styled scrollbars" |

What the verdicts mean for the direction:

- Motion is short and quiet. Pages change with no motion, and only small parts move.
- Pictures are toned to ink and have grain.
- Round 3 of the board shows 3 kinds of scrollbar.

Round 3 showed 3 scrollbars.

| Card | Option | Verdict |
|---|---|---|
| S1 | A thin thumb in ink at 35%, always visible, as in the Claude app | dislike |
| S2 | A thumb that shows only on hover | dislike |
| S3 | A thin thumb in the line colour of the paper that darkens on hover | like |

- Scrollbars are hairlines in the line colour. The owner closed board R-6 on 2026-12-21.

### Board R-7: design directions (2026-12-21)

The board showed 3 directions of the one style. Each direction showed the same components in light and dark mode.

| Card | Direction | Verdict |
|---|---|---|
| D1 | Ma: light weights, wide space, 55 px rows, one line of figures, no glow and no glass | no verdict |
| D2 | Desk: 34 px rows, bento figures, the chat next to the work surface, glass on the composer | dislike |
| D3 | Ink and light: 110 px display type on an ink mesh with grain, a glass toolbar, a pigment glow on the composer, dark first | want |

| Words of the owner |
|---|
| "I like how clean is Ma" |
| "I also like Ink and light is is more agentic" |
| "Can you prioritise clean design in Ink and light?" |

What the verdicts mean for the direction:

- The direction is D3 Ink and light, made as clean as D1 Ma.
- The dense rows and the 5 + 8 chat split of D2 are not the direction.
- Round 2 of the board shows 3 clean versions of Ink and light. They differ in how much light they keep.

Round 2 showed 3 clean versions of Ink and light. All 3 used Geist 300 display type, 55 px rows and the error word and icon of Ma. A glow of 2 colours showed around the composer only while an agent worked.

| Card | Version | Verdict |
|---|---|---|
| C1 | Light on the agent only: no mesh, one line of figures | like |
| C2 | One field of light: C1 and an ink mesh with grain behind the page title | like |
| C3 | Ink and light, tidied: the mesh, a glass toolbar and bento figures in hairline cells | dislike |

| Words of the owner |
|---|
| "AI overlay animation is feel clunky make it smoother" |
| "the gradient looks cut the glass effect look like not complete" |
| "Also the table header dividers are too contrast" |
| "the buttons looks also not great" |

What the verdicts mean for the direction:

- The glow turns slowly and smoothly. It fades in and out.
- The second button is quieter than the outline in ink of round 2. Round 3 shows 3 forms.
- The mesh fades into the page. It has no hard boundary.
- The glass toolbar and the bento figures are not in the direction.
- The line under a table header and above the figures is in the line colour, not in ink.
- Round 3 of the board shows C1 and C2 with these changes.

Round 3 showed C1 and C2 with the changes as F1 and F2, and 3 forms of the second button.

| Card | Option | Verdict |
|---|---|---|
| F1 | Light on the agent only: no mesh | dislike |
| F2 | One field of light: an ink mesh with grain behind the page title that fades into the page | like |
| B1 | Second button: a quiet fill of ink at 7%, no border, a muted icon | like |
| B2 | Second button: a border in the line colour, no fill | dislike |
| B3 | Second button: text only until you point at it | dislike |

| Words of the owner |
|---|
| "The light theme button colour looks danger and as a different colour, in dark mode it is more orange and in the light mode it is more like red, revisit and double check colour theme" |

What the verdicts mean for the direction:

- The direction is F2 with the B1 button.
- The light seal `#C23B22` has a hue of 33° in the Oklch colour space, which measures hue as the eye sees it. The error colour `#AB544D` has a hue of 26°, so the light seal looks like an error. The dark seal `#D96629` has a hue of 45°.
- Round 4 of the board shows 3 seal pairs with one hue in both modes.

Round 4 showed 3 seal pairs on the hue of English Red, 45°.

| Card | Seal | Verdict |
|---|---|---|
| S1 | `#D96629` with an ink label in both modes | dislike |
| S2 | `#C4530C` with a white label in both modes | dislike |
| S3 | Light `#BD4D00` with a white label (4.97:1), dark `#D96629` with an ink label (5.44:1) | like |

| Words of the owner |
|---|
| "Last thing that the font style feels to thick and bold" |
| "See Like Want Dislike text style - feels OK" |

What the verdicts mean for the direction:

- The seal is S3: one hue in both modes, a deeper step in light mode.
- The labels of the buttons look too heavy. The verdict buttons of the board look correct.
- Round 5 of the board shows 3 lighter forms of the button label.

Round 5 showed 3 lighter forms of the button label, with the S3 seal and the B1 button.

| Card | Label | Verdict |
|---|---|---|
| W1 | Geist 500 with greyscale smoothing | dislike |
| W2 | Geist 450 with greyscale smoothing | like |
| W3 | Geist 400 with greyscale smoothing | dislike |

- The label of a button is Geist 450, and all text uses greyscale smoothing.
- The owner closed board R-7 on 2026-12-21. The direction is F2 with the B1 button, the S3 seal and the W2 label. [direction.md](direction.md) holds it.

### Design overview: the last 8 gaps (2026-12-21)

Part 8 of the [design overview](https://claude.ai/artifact/AmejiAwMbup7QHmDYDz2Lp) drew one proposal for each part that board R-7 did not show, in dark mode and in light mode.

| Gap | Proposal | Verdict |
|---|---|---|
| G1 | The spacing steps, the padding rule and the borders of [../design/layout.md](../design/layout.md) and [../design/component-rules.md](../design/component-rules.md) | like |
| G2 | Button states: hover, pressed, focus and disabled | like |
| G3 | The screen on a phone of 390 px | like |
| G4 | Charts with grey ink and one value in the seal colour | like |
| G5 | The 110 px page title on an app screen, H1 on a document | like |
| G6 | Fields, a select, check boxes, a menu, a toast, a dialog and the empty state | like |
| G7 | `ProgressLog`, `InlineDiff` and `TaskCard` | like |
| G8 | A picture in a 1 px frame with a caption | like |

- The owner liked each proposal, so each one is now a rule of the [design system](../design/README.md).
- No question of the research stream stays open.


### Spec questions and accessibility answers (2026-12-21)

The owner answered 5 spec questions and 2 accessibility questions in the coordinator session of 2026-12-21. The owner chose option B in each of the 5 spec questions. The answers are recorded from the owner answers of that day.

| Question | Option that the owner chose | Option not chosen |
|---|---|---|
| SQ-1: Badge tone colours | B: text in ink, and the square mark of K-3 takes the C-4 state colour | A: the state colour on more than the square mark |
| SQ-2: Link look | B: text colour, underline in the seal. The underline is a mark, so C-3 holds | A: underline in the control colour |
| SQ-3: Chart series colours | B: a review board for 6 series colours. The pick is open | A: grey ink and the seal only |
| SQ-4: Button kinds | B: a separate prop for the seal. `plain` and `chip` stay | A: a new variant for the seal |
| SQ-5: Chip turned-on look | B: an ink fill, as the checked box of K-4 | A: the strong edge of L-4 |

| Question | Answer of the owner |
|---|---|
| A11Y-1: ModeSwitch one-letter shortcut (WCAG 2.1.4) | The letter works only while ModeSwitch has focus |
| A11Y-2: chart context grey (WCAG 1.4.11) | Darken the grey to 3:1 in light and dark. K-9 changes its value |

- K-1: a separate prop turns on the seal look, and a chip that is turned on has an ink fill. [components.md](../design/components.md) has the rule.
- K-3: the badge text is ink and only the square mark takes a state colour. [components.md](../design/components.md) has the rule.
- K-11: a link has the text colour and an underline in the seal. [components.md](../design/components.md) has the rule.
- S-4: the one-letter shortcut of ModeSwitch works only on focus. [colour.md](../design/colour.md) has the rule.
- K-9: the context grey is 45% of the text colour, the lightest whole share with 3:1 or more on the page and the surface in both modes. Code computed the share. [charts.md](../design/charts.md) has the rule, and [colour.md](../design/colour.md) has the 4 pairs.
- SQ-3 stays open until the owner picks a set on a review board.

### Icons with no 16 px drawing (2026-12-21)

The core stream found that the Fluent set has no 16 px drawing of 2 icons of M-2: `share_ios` (share) and `window_console` (terminal). The owner chose from 3 options in a question of the core stream.

| Option | Verdict | Words of the owner |
|---|---|---|
| At 16 px, use the Fluent drawings `share_16_regular` and `window_dev_tools_16_regular`. At 20 px, keep `share_ios_20_regular` and `window_console_20_regular` | like | "Use Fluent 16 px alts" |
| Show the 20 px drawing at 16 px | dislike | none |
| Give the 2 icons a 20 px export only | dislike | none |

- M-2: at 16 px, share and terminal use the Fluent 16 px drawings above. [icons.md](../design/icons.md) has the rule.

### Owner verdicts on the token contract (2026-12-22)

The token work showed 2 open values: the colour of the light side column, and the state mark of a Badge on its own wash.

| Option | Verdict | Words of the owner |
|---|---|---|
| Light side column `#ECEBE7`, the surface value, as in the design overview | like | "Confirm #ECEBE7" |
| (a) The 5 × 5 px state mark is decoration, as the agent glow. The word carries the state | like | "Confirm (a)" |
| (b) Darker mark colours, with the pairs in C-5 | not picked | — |
| (c) The mark only on the page, not on the wash | not picked | — |

- C-1: the light side column has the surface value. [colour.md](../design/colour.md) has the rule.
- C-6: the state mark of a Badge is decoration. [colour.md](../design/colour.md) has the rule. The measured mark-on-wash pairs: light done 2.55:1, light waiting for input 2.81:1, light working 2.90:1, dark error 2.76:1.

The contrast test showed 2 more gaps: the mesh spot had no token, and C-5 had 1 side row.

| Option | Verdict | Words of the owner |
|---|---|---|
| Mesh spot: its own colour token in light and dark, with the C-5 spot values | like | "Own token" |
| Side column: contrast rows for muted text, the control edge and the seal | like | "Add the rows" |

- C-1, C-2: the mesh spot is a colour role: `#D3C5B8` in light mode, `#443228` in dark mode. [colour.md](../design/colour.md) has the rule.
- C-6: the mesh spot is only the contrast reference for text on the mesh (option a, "pick - a"). No component uses it as a fill, so the control edge (2.19:1 light, 2.34:1 dark), the light seal (2.95:1) and the light chart grey (2.80:1) have no need on it.
- C-2: the mesh spot row stays between side and page ("keep").
- The raw colours of the mesh spot are named by pigment: `palette.ink-mesh.light` and `palette.ink-mesh.dark` ("rename", ink mesh).
- C-5: the side column has rows for muted text, the control edge and the seal in both modes. Each row meets its need. [colour.md](../design/colour.md) has the rows.

### Owner verdicts on the token build (2026-12-22)

The design review of the token build asked 4 questions about the modes and one name.

| Option | Verdict | Words of the owner |
|---|---|---|
| The root attribute `data-mode` sets the mode | like | "Confirm all 4" |
| Dark is the default mode when the root has no `data-mode` and the system gives no setting | like | "Confirm all 4" |
| Light is the default mode | not picked | — |
| Each mode sets the CSS property `color-scheme` | like | "Confirm all 4" |
| The dark role "card" is renamed "surface", as the token and the vocabulary | like | "Confirm all 4" |

- S-4: `data-mode` sets the mode, dark is the default, and each mode sets `color-scheme`. [colour.md](../design/colour.md) has the rule.
- C-2, C-5: the dark role is "surface". [colour.md](../design/colour.md) has the rule.

### Owner verdicts on the layout and motion token names (2026-12-22)

The layout and motion tokens needed names that the vocabulary did not have.

| Option | Verdict | Words of the owner |
|---|---|---|
| Names by use: `radius.small`, `radius.control`, `radius.large`, `radius.dialog`; `height.small`, `height.control`, `height.large`; `border.width`, `focus.width`, `focus.offset` | like | "By use (Recommended)" |
| Names by step: `radius.1` to `radius.4`, `height.1` to `height.3` | not picked | — |
| A duration and an easing for each motion of M-3: `duration.*` and `easing.*` | like | "duration.* + easing.* (Recommended)" |
| One group `motion.*` | not picked | — |

- L-3, L-4, L-5 and M-3 give the values. `docs/standard/vocabulary.csv` has the names.

### Board R-8: chart series colours (2026-12-22)

Board R-8 showed 2 sets of 6 chart series colours, B and D. No set has 3:1 in both modes with one value for each colour.

| Option | Verdict | Words of the owner |
|---|---|---|
| Set D, Paul Tol "Muted": indigo, cyan, teal, green, sand, rose (`BSD-3-Clause`) | like | "Set D, Muted" |
| Set B, Paul Tol "Bright" | dislike | Disliked |
| One value for each mode: each colour gets a light value and a dark value of the same hue, with 3:1 on the page and the surface of its mode. Code computes each value | like | "Value per mode" |

- C-7: a chart gives each series one of the 6 colours of set D, with a light value and a dark value. [colour.md](../design/colour.md) has the rule. C-5 has the 24 pairs.
- The source values, the method and the computed values are in [colour.md](colour.md), section "Verdict of 2026-12-22".
- Set B is under "Avoid" in [colour.md](colour.md).

### Owner verdict on the component token names (2026-12-22)

The specs proposed the paths of the component layer.

| Option | Verdict | Words of the owner |
|---|---|---|
| The spec names: `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed`, `color.focus`, `color.strong`, `size.row.comfortable`, `size.row.compact` | like | "Use the spec names (Recommended)" |

- K-1, K-2, K-7 and L-4 give the values. The seal hover (106% brightness), the seal pressed state (94%) and the disabled opacity (40%) stay in the component styles: no colour token can hold them.

### Owner verdict on the print values (2026-12-22)

Record 0018 made print a third mode. The owner gave its values.

| Option | Verdict | Words of the owner |
|---|---|---|
| Ink on white: white paper `#FFFFFF` for the page, the surface and the side, the light text and muted ink, the seal stays, no washes, no mesh and no glow | like | "Ink on white", confirmed in chat on 2026-12-22 |
| Print uses the light values (C-1) and the light washes (C-4) | not picked | — |
| State marks in ink | like | "Ink marks" |
| State marks in their light colours | not picked | — |
| The line and the control edge in ink | like | "Ink edges" |
| The line and the control edge in their light greys | not picked | — |
| The chart series keep their light values (C-7) | like | "Keep light values", 2026-12-22 |
| The chart series in ink | not picked | — |
| A printed card takes the line edge in ink | like | "Line edge", confirmed in chat on 2026-12-22 |
| The selected item shows its state through the ink fill and the text, as all edges are ink | like | "Accept", confirmed in chat on 2026-12-22 |
| C-8 names the icons: they print in ink | like | "Yes, name them", confirmed in chat on 2026-12-22 |

- C-8 of `docs/design/colour.md` holds the values. C-5 holds the print pairs.

### Owner verdict on the type tokens (2026-12-22)

The specs proposed the paths of the fonts and the type roles.

| Option | Verdict | Words of the owner |
|---|---|---|
| Type tokens with the spec names and the values of T-1 and T-2 | like | "Yes, tokens, spec names", confirmed in chat on 2026-12-22 |
| `type.<role>.size`, `.line-height`, `.weight` and `.letter-spacing` for each role; `font.sans` "Geist, sans-serif" and `font.mono` "Fragment Mono, monospace" | like | "Yes, as proposed (Recommended)" |
| The same role tokens, with no generic font fallback | not picked | — |

- T-1 and T-2 of `docs/design/type.md` give the values. `docs/standard/vocabulary.csv` has the names.

### Owner verdict on the Button questions (2026-12-22)

The spec of the Button had open questions on the seal prop, the turned-on look, the icon, the large control and a long label.

| Option | Verdict | Words of the owner |
|---|---|---|
| The prop `seal`, only on a `plain` Button, never with `pressed` (Q-8, Q-11, Q-13) | like | "seal, plain only (Recommended)" |
| The label on the ink fill is `color.page`, and hover does not change the ink fill (Q-9, Q-10) | like | "Page colour, no hover (Recommended)" |
| A `plain` toggle that is turned on gets the ink fill, as a chip (Q-12) | like | "Ink fill, as a chip (Recommended)" |
| An icon slot and the prop `large` for the large control (Q-4, Q-5) | like | "Both" |
| A long label wraps, and 34 px is the least height (Q-7) | like | "Wrap, 34 px least (Recommended)" |

- [Button.md](../../specs/Button.md) holds each answer. K-1 and K-2 give the values.

### Owner verdict on the line heights of T-2 (2026-12-22)

The T-2 table and its line-height note disagreed for 2 roles.

| Option | Verdict | Words of the owner |
|---|---|---|
| The table wins. The note names Code (26 px) and Display (110 px) as exceptions | like | "Table wins", confirmed in chat on 2026-12-22 |
| The note wins. Code and Display change | not picked | — |

### Owner verdicts on reduced motion, the motion distances and the small height (2026-12-22)

| Option | Verdict | Words of the owner |
|---|---|---|
| One `prefers-reduced-motion` block in the tokens sets each duration to 0 s, the working band too | like | "Tokens set 0 s", confirmed in chat on 2026-12-22 |
| Each component stops its own motion | not picked | — |
| The rise of 10 px, the grow from 92% and the drop of 6 px of M-3 as tokens | like | "Motion tokens", confirmed in chat on 2026-12-22 |
| Names by motion: `distance.enter`, `scale.menu`, `distance.menu` | like | "By motion (Recommended)" |
| One motion group: `motion.rise`, `motion.grow`, `motion.drop` | not picked | — |
| `height.small` is for display only and never pressable. A pressable part uses `height.control` or larger | like | "Never pressable", confirmed in chat on 2026-12-22 |

- M-3, M-5 and L-3 of `docs/design/component-rules.md` hold the rules.

### Owner verdict on the spec decision sheet (2026-12-22)

The decision sheet of the specs gave a recommended option for some questions. The owner accepted each recommended option. The rows below change a design rule, a rule of the spec index or the vocabulary. The IDs are the IDs of the sheet.

| Option | Verdict | Words of the owner |
|---|---|---|
| CH-2a A and CH-2b A: the target is a dashed line of 1 px in `color.text`. The dash and the gap stay open | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| CH-3 A: chart labels and numbers in Small, the label muted and the number ink | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| CH-5a A: BarChart labels wrap under the bars, an exception to the ratio of K-9 | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| CH-8b A: the Legend key for the measured value is `measured`, so `done` keeps one meaning | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| GP-4 A: a code block has a padding of 13 px | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| GP-5a A: a component has no outer margin, and the parent layout sets the gap | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| CT-4a: the DataTable prop `tagColumns` becomes `filterColumns` | like | "filterColumns", in the coordinator session on 2026-12-22 |
| CT-5 A: the step bars of a BarChart stay the context grey, and the Legend gets a grey key `context` for them. K-9 does not change | like | "Grey + grey key", in the coordinator session on 2026-12-22 |
| Sheet option RL-1 A: a fixture name that holds a "Do not use" word gets a new name, in a table of old and new names | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| Sheet option RL-2 A: no event props. Core behaviours bind on data attributes, and the root passes other attributes through | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| Sheet option RL-3 A: one core behaviour owns the client state. Each library renders the first markup, and core gives one script for the mode before the first paint | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |
| Sheet option JS-1 A: a part that needs a behaviour has the `hidden` attribute until the behaviour binds | like | No words: the owner accepted the recommended option, in the coordinator session on 2026-12-22 |

- K-9 of [charts.md](../design/charts.md) and L-3 of [component-rules.md](../design/component-rules.md) have the rules. [specs/README.md](../../specs/README.md) has the library rules. `docs/standard/vocabulary.csv` has the term `measured`.

### Owner verdict on the shared looks of the spec decision sheet (2026-12-22)

The decision sheet of the specs asked for the type roles and the colours of text with no rule. The owner chose the options below. The IDs are the IDs of the sheet.

| Option | Verdict | Words of the owner |
|---|---|---|
| TY-1 A: Small, weight 400, no letter spacing, with no change of case, for short status text | like | No words: the owner chose this option, in the coordinator session on 2026-12-22 |
| TY-2 A: H4 for the title of a card | like | No words: the owner chose this option, in the coordinator session on 2026-12-22 |
| TY-4a A and TY-4b A: a caption in Small and `color.muted`. A table caption is above the table, 8 px from the header row | like | No words: the owner chose this option, in the coordinator session on 2026-12-22 |

- T-2 of [type.md](../design/type.md) has the rule.
- The rejected options are under "Avoid" in [type.md](type.md).
- TY-3b, TY-4c, TY-4d and TY-5a change one spec each, not a rule.

### Owner verdict on the questions of the wave 2 controls (2026-12-22)

The build session of the controls showed the open questions of the Badge, the Link, the Kicker, the Lead, VisuallyHidden, the CopyButton and the ModeSwitch, with one recommended pick each.

| Option | Verdict | Words of the owner |
|---|---|---|
| Badge: the text in Small | like | "Small (Recommended)" |
| Each recommended pick of the list: the Badge wraps, its mark is `space.2` and an empty `span` with `aria-hidden`. The Kicker is a plain `p`. The Lead has no outer margin. VisuallyHidden keeps its raw 1 px as a named exception of DS-3. The CopyButton sits in a row above the code block, with 13 px of code padding, a new delay on each press and the behaviour as the owner of its texts. The ModeSwitch shows words only, is 34 px on each screen, has no transition and gets one pre-paint snippet from the core package | like | "Take all picks (Recommended)" |

- The specs of the 7 components hold each answer. The later sheet changed the Link and the CopyButton: see the next verdict.

### Owner verdict on the Link and the CopyButton (2026-12-22)

The owner had 2 sets of answers for the Button, the Link, the CopyButton and the ModeSwitch: the answers in the build session and a later sheet of the coordinator session. The build session showed the 8 differences.

| Option | Verdict | Words of the owner |
|---|---|---|
| The later sheet for the Link and the CopyButton only. The Button and the ModeSwitch keep the answers of the build session | like | "Set 2, Link/Copy only" |
| LK-1: on hover, the underline changes to the strong edge of L-4 in the 150 ms fade of M-3 | like | No words: a row of the later sheet |
| LK-2: the current Link has a 1 px line in the strong edge at its start, in place of weight 500 | like | No words: a row of the later sheet |
| The gap from that line to the text is 8 px (`space.3`) | like | "8 px, space.3 (Recommended)" |
| LK-4: the target height follows the line height of the text role, never under 24 px | like | No words: a row of the later sheet |
| LK-6: the focus ring of a Link has the 5 px corner of L-5 | like | No words: a row of the later sheet |
| LK-7: the variant `quiet` goes, because it looks the same as `default` | like | No words: a row of the later sheet |
| NM-2: the prop for the new tab text is `externalHint`, in place of the name of the build session | like | No words: a row of the later sheet |
| CB-2: a failed copy shows the `error_circle` icon and the word "Error" before the text, as K-5 | like | No words: a row of the later sheet |
| The page colour label on the ink fill, the separate prop `seal`, words only on the ModeSwitch, 34 px everywhere and no fade of the mode change | like | "Set 2, Link/Copy only": the answers of the build session stay |

- K-11 of [components.md](../design/components.md) has the Link rules. K-5 has the word "Error". [Link.md](../../specs/Link.md) and [CopyButton.md](../../specs/CopyButton.md) hold the answers.

### Owner settlement of the answer conflicts (2026-12-22, 07:40)

The coordinator session showed the owner each conflict between its sheet and the build session. This settlement wins over each earlier answer, also over "Set 2, Link/Copy only".

| Option | Verdict | Words of the owner |
|---|---|---|
| OQ-1 to OQ-3: the Button keeps the prop `seal`, the boolean `large` and the label `color.page` on the ink fill, as merged | like | No words: a row of the settlement |
| OQ-4: each ink-filled control changes brightness on hover and on press, as the seal button of K-2 | like | No words: a row of the settlement |
| OQ-5 to OQ-7: the current Link has a strong-edge line at its start, the variant `quiet` goes, and the focus ring of a Link has the 5 px corner | like | No words: a row of the settlement |
| OQ-8: the Link keeps the prop `externalText` | like | No words: a row of the settlement |
| OQ-9: a mode change cross-fades the page in 150 ms, a new row of M-3. Reduced motion stops it. It is the one exception to the dislike of cross-fades in this file | like | No words: a row of the settlement |
| OQ-10: the ModeSwitch and the FilterBar use the large control on the mobile screen | like | No words: a row of the settlement |
| The mobile screen of OQ-10 is each screen with a touch pointer, `(pointer: coarse)` | like | "Touch pointer (Recommended)", in the build session |

- K-2, M-3 and L-3 of [component-rules.md](../design/component-rules.md) have the rules.

### Final pick of the answer set (2026-12-22)

The coordinator session asked the owner which set is final. The owner chose the set of the W2-1 build session. This pick wins over the settlement of 07:40.

| Option | Verdict | Words of the owner |
|---|---|---|
| The set of the W2-1 build session is final | like | "W2-1's set" |
| The Button stays as merged: the label `color.page` on the ink fill, and no change of the ink fill on hover or hold. OQ-4 does not apply | like | "W2-1's set" |
| The Link keeps the prop `externalHint` (NM-2). OQ-8 does not apply. The variant `quiet` goes, the start line is 8 px from the text, and the focus ring has the 5 px corner | like | "W2-1's set" |
| The CopyButton has the prop `errorLabel` | like | "W2-1's set" |
| The ModeSwitch shows words only, is 34 px on each screen, and a mode change has no fade. OQ-9 and OQ-10 do not apply | like | "W2-1's set" |

- The rules of K-2, M-3 and L-3 did not change. The settlement section above names rule changes that were not made.
- The cross-fade of the page stays a dislike, with no exception.

### Owner verdicts on the classic theme (2026-12-22)

Classic keeps the look of the import source. The owner saw a review board and the design system guide drawn in the classic colours.

| Option | Verdict | Words of the owner |
|---|---|---|
| Build classic in wave 1 | like | "Run a review board", then "Build classic" |
| Cut classic from wave 1 | not picked | — |
| The mapping of the source colours to the roles of C-9 | like | "Like it", after the classic copy of the guide |
| The faint grey of the source as the subtle role, under 3:1 | not picked | — |
| The muted grey as the subtle role | like | "Muted grey" |
| Default values for the mesh spot, the chart context and the 4 washes | like | "Default values" |
| Classic print in the light colours of the source | not picked | — |
| Classic print as ink on white (C-8) | like | "Ink on white (C-8)" |
| Colours only | not picked | — |
| The fonts of the source too | like | "Fonts too" |

| The classic seal and error hues as an exception to C-3 | like | "Classic exception" |
| Series 1 and 4 near the state colours as an exception to C-7 | like | "Classic exception" |
| The classic Button at weight 500 | like | "Classic Button 500" |
| A classic card with no edge, as in the default theme | like | "Accept it" |

- C-9 of `docs/design/colour.md` and T-1 of `docs/design/type.md` hold the rules.

### Owner verdicts on the Link, the ModeSwitch and the ink fill (2026-12-22)

The specs of Button, Link and ModeSwitch had questions that the rules did not answer. The owner chose one set of answers for the 3 components.

| Option | Verdict | Words of the owner |
|---|---|---|
| The current Link has a line in the strong edge at its start, 8 px from the text | like | No words: the owner chose the set in the coordinator session on 2026-12-22 |
| A Link has no quiet look | like | No words: the owner chose the set in the coordinator session on 2026-12-22 |
| The focus ring of a Link has corners of 5 px | like | No words: the owner chose the set in the coordinator session on 2026-12-22 |
| No hover change on the ink fill of a Button | like | No words: the owner chose the set in the coordinator session on 2026-12-22 |
| A brightness change on the ink fill on hover | not picked | — |
| The ModeSwitch shows words only and is 34 px on each screen | like | No words: the owner chose the set in the coordinator session on 2026-12-22 |
| The large control for `ModeSwitch` and the chips of `FilterBar` on a phone | not picked | — |
| A fade of 150 ms when the mode changes | not picked | — |

- K-11 of [components.md](../design/components.md) and L-5 of [component-rules.md](../design/component-rules.md) have the rules.

### Owner verdicts on the design audit questions (2026-12-22)

The design audit found rules that disagreed with each other or with WCAG 2.2. The owner took the recommended option of each question.

| Option | Verdict | Words of the owner |
|---|---|---|
| The `neutral` Badge has no mark and muted text | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The files of `docs/design/` win, and the design system guide follows them | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| Text on a wash or on the quiet fill always has the text colour | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The text colour only where the muted colour fails | not picked | — |
| The seal never sits on the mesh. The mesh holds only the page title and the lead | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| A darker mesh spot, so the seal passes on the mesh | not picked | — |
| The working band moves once for each step, and the turn of the agent glow stops after 5 s (WCAG 2.2.2) | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| A pause control near the composer | not picked | — |
| One seal button for each page. A page shows one `InlineDiff` at a time | like | No words: the owner chose this option, in the coordinator session on 2026-12-22 |
| The `InlineDiff` is the example of "Prefer undo to a warning": an accepted hunk can be put back with Undo, with no dialog first | like | "InlineDiff: an accepted hunk can be put back with Undo", in the coordinator session on 2026-12-22 |
| A rejected hunk of the `InlineDiff` also has Undo: the same control for the same kind of mistake | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| Only an accepted hunk has Undo | not picked | — |
| The terms of the `InlineDiff` join the vocabulary: hunk, diff line, sign, undo, word of the decision, status region, pending, accepted, rejected, and the new state decided | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| Rename the data attributes of the `InlineDiff` with approved words only | not picked | — |
| A part writes a native `button` with the class `ui-button` until the `Button` passes `aria-describedby` on | like | "Rendering a native button with class ui-button is fine", in the coordinator session on 2026-12-22 |
| The hover thumb of the scrollbar has the subtle colour: `#868583` light, `#6D6D6D` dark | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The wording of L-1, L-4, C-3, S-3, A-1, A-4 and T-2 names each exception | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |

- The owner approved the 9 names of the agent components on 2026-12-21. A-1 of [agent-parts.md](../design/agent-parts.md) lists them.
- These rules hold the answers:

| File | Rules |
|---|---|
| [colour.md](../design/colour.md) | C-3, C-6 |
| [layout.md](../design/layout.md) | L-1, S-2, S-3 |
| [component-rules.md](../design/component-rules.md) | L-4, M-3, M-4 |
| [agent-parts.md](../design/agent-parts.md) | A-1 (with the Undo of the `InlineDiff`), A-4, A-5 |
| [type.md](../design/type.md) | T-2 |

### Owner verdict on the small type step (2026-12-22)

The design audit found that 16 ÷ 13 = 1.23, not 1.618.

| Option | Verdict | Words of the owner |
|---|---|---|
| Name 13 px as the one small step below 16 px. No size changes | like | "Name 13 px as exception" |

- The rule text of T-2 says it as "13 px is the one step that is not golden". The T-2 note also names Figure and Lead with their line heights. This follows the verdict "Table wins" of 2026-12-22.

### Owner answers on the open items of the controls (2026-12-22)

The coordinator session showed the owner the open items of the controls PR, with a recommended pick each.

| Option | Verdict | Words of the owner |
|---|---|---|
| The Badge is 23 px: the Small line of 21 px and the 1 px border, and K-3 changes | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| A line height of 19 px inside the border, so that the Badge is 21 px | not picked | — |
| The ModeSwitch status says only the new mode, and the CopyButton says each result in its live region and in the button name, as the specs say | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The state mark of a Badge stays decoration, with no token change (A11Y-3 (a)) | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| One seal button for each page, plus one inside an open dialog | like | No words: the owner gave it with the audit answers, in the coordinator session on 2026-12-22 |

- K-3 of [components.md](../design/components.md) has the height of the Badge. C-3 of [colour.md](../design/colour.md) gives the seal buttons of a page and of an open dialog.

### Owner verdicts on the principles that the library does not follow (2026-12-22)

Some principle examples now say the opposite of their principle, because a design rule chose another value.

| Option | Verdict | Words of the owner |
|---|---|---|
| Keep the text of the principle, and mark it "Rejected" with the ID of the rule that says why | like | "Mark rejected" |
| Write the principle again in the words of the rule | not picked | — |

- The folder rule is in [principles/README.md](../design/principles/README.md).

### Owner verdicts on the last design audit questions (2026-12-22)

The design audit found places where 2 rules disagreed, or where a rule broke WCAG 2.2.2.

| Option | Verdict | Words of the owner |
|---|---|---|
| Keep "few heading levels". Mark "small steps" rejected in part, with T-2 | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| One seal button for each page, plus one in an open dialog. The dialog is a surface of its own | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| An empty state uses a quiet button when the page has a seal button | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| `StatTiles` sit in one row on a wide screen and in 2 even columns at 390 px. S-3 forbids only a grid of mixed sizes | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| The halo of the agent glow pulses for 5 s, then stays still while the agent works | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| The send button of the composer in the guide is a quiet button (K-1) | like | No words: the owner answered in the coordinator session on 2026-12-22 |

- [principles/type-and-space.md](../design/principles/type-and-space.md), C-3 of [colour.md](../design/colour.md), K-4 and K-8 of [components.md](../design/components.md), S-3 and S-5 of [layout.md](../design/layout.md), A-4 of [agent-parts.md](../design/agent-parts.md) and M-3 of [component-rules.md](../design/component-rules.md) have the rules.
- The quiet send button applies to the design system guide only. No rule changed for it.

### Owner verdict on the questions of the wave 2 layouts (2026-12-22)

The specs of the Section, the Part, the Frame and the DocLayout had open questions, each with a recommended option. The owner took the recommended option of each question.

| Option | Verdict | Words of the owner |
|---|---|---|
| The focus ring of a side slot sits inside its edge, from 2 px to 4 px in | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The frame keeps 4 px of clear space between each side slot and the viewport | not picked | — |
| The H1 of a document takes 42 px, the H2 size, on a phone | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| The H1 of a document keeps 68 px on a phone | not picked | — |

- L-4 of [component-rules.md](../design/component-rules.md) and S-5 of [layout.md](../design/layout.md) have the rules.

### Owner answer on the small row of L-3 (2026-12-22)

The design review found that the small row of L-3 named only "tag", a "Do not use" word for the Badge, and that no component reads `height.small`.

| Option | Verdict | Words of the owner |
|---|---|---|
| Keep the row for display only, and call it "small label" | like | No words: the owner took the recommended option, in the coordinator session on 2026-12-22 |
| Remove the row and the token `height.small` | not picked | — |
| Keep the row as it is | not picked | — |

- L-3 of [component-rules.md](../design/component-rules.md) has the row.

### Owner verdicts on the series review (2026-12-22)

The series review asked 2 questions. The owner chose these options in the coordinator session.

| Option | Verdict | Words of the owner |
|---|---|---|
| Accept the series hues near the state colours, because the Legend label names each series | like | "Accept" |
| Set a minimum hue distance between a series and a state colour | not picked | — |
| Add the ratios of each series on the side to C-5, and check them in the test | like | "Add the rows" |
| Leave the side out of C-5 | not picked | — |

- C-5 and C-7 of [colour.md](../design/colour.md) have the rules.

### Owner verdict on the hover of the scrollbar (2026-12-22)

Standard CSS cannot colour the thumb only while the pointer is on it once `scrollbar-color` is set. The owner chose an option in the coordinator session.

| Option | Verdict | Words of the owner |
|---|---|---|
| A: the scrollbar turns to the subtle colour while the pointer is on the scroll area | like | "option A" |
| B: no hover, the thumb stays in the line colour | not picked | — |
| C: `::-webkit-scrollbar` styles, with a hover on the thumb in WebKit and Chromium only | not picked | — |

- M-4 of [component-rules.md](../design/component-rules.md) has the rule.

### Owner verdicts on the questions of the scrollbar review (2026-12-22)

The design review of the scrollbar asked 3 questions. The owner accepted the recommended options in the coordinator session.

| Option | Verdict | Words of the owner |
|---|---|---|
| 1 A: the Frame and the Table do not repeat the thumb colours of `base.css` | like | "Accept recommended" |
| 1 B: each component keeps its own thumb colours | not picked | — |
| 2 B: the hover colour applies only with a pointer that can hover, `@media (hover: hover)` | like | "Accept recommended" |
| 2 A: the hover colour on each screen, also after a tap on a touch screen | not picked | — |
| 3 A: the thin thumb at rest needs no 3:1, because the browser draws it and the arrow keys scroll the box | like | "Accept recommended" |
| 3 B: the thumb is `color.subtle` at rest too | not picked | — |

- M-4 of [component-rules.md](../design/component-rules.md) has the rule. Q-12 of `specs/Table.md` has answer 3 A.

### Owner verdicts on the agent aura, the still pulse, the StatTiles and the space tokens (2026-12-22)

The last design reviews asked questions on A-4, S-1, C-3, L-1 and the vocabulary.

| Option | Verdict | Words of the owner |
|---|---|---|
| The pulse stays still at 14% after 5 s | like | "yes" |
| Between a phone and a wide screen, `StatTiles` stay in one row while each tile keeps its least width, then take 2 even columns | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| Name the turning line and the pulse of an agent "aura" (agent aura). "glow" stays a "Do not use" word | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| The least width of a tile is 144 px (`space.9`) | like | No words: the owner accepted the 144 px proposal of the StatTiles spec in the coordinator session on 2026-12-22 |
| Under reduced motion, the pulse stands still at 14% | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| `StatTiles` have no seal mark. So C-3 gives the seal to the one value of a chart only, not to a row of figures | like | No words: the owner answered in the coordinator session on 2026-12-22 |
| L-1 writes the space tokens as the token files do: `space.9` | like | No words: the owner answered in the coordinator session on 2026-12-22 |

- A-4 of [agent-parts.md](../design/agent-parts.md), S-1 of [layout.md](../design/layout.md), C-3 of [colour.md](../design/colour.md) and L-1 of [layout.md](../design/layout.md) have the rules. The term `aura` is in [vocabulary.csv](../standard/vocabulary.csv).

### Owner verdicts on the dotted ProgressBar (2026-12-22)

The owner gave a picture of a dotted bar, then saw drawings of its options and a live demo of 3 animations. For the animation, the owner showed a live bar that fills with the scroll of the page. That bar has no transition, and the text under it names the part in view.

| Option | Verdict | Words of the owner |
|---|---|---|
| The dotted look as a second look of the ProgressBar | like | "this type of progress bar I really like" |
| The colour of the filled part is free, so it is ink. The green of the picture and the green of the state done need a new use of colour (C-3) | like | "color can be different" |
| The label shows above the bar | like | "additional text above it to help with the context" |
| The text under the bar has the Label role | like | "every thing aelse is accepted" |
| The text under the bar as in the picture (monospace, 12 px), or in the Small role | not picked | — |
| The empty dots are 27% ink | like | "every thing aelse is accepted" |
| The empty dots are 45% ink | not picked | — |
| The filled part grows with the scroll, with no transition | like | "main idea is pixelate animation", then "scroll and check" on the live bar |
| New dots fill column by column, appear in a mixed order, or blink at the end of the bar | not picked | — |

- K-12 of [reading-progress.md](../design/reading-progress.md) has the rule. C-1, C-2, C-8 and C-9 of [colour.md](../design/colour.md) have the track colour.

### Owner verdicts on the Markdown component (2026-12-22)

The owner asked for a component that draws Markdown files with the components of the library. 4 questions had no rule. The owner answered on a question card.

| Option | Verdict | Words of the owner |
|---|---|---|
| The component reads the files of any repository, not the files of 1 project only | like | "It does not matter, it can be any repository" |
| A cell of a Table can hold links, code and strong text | like | "Yes, rich cells" |
| The heading above a table names it for a screen reader, and nothing more shows | like | "Hidden, from heading" |
| A quote has a 1 px line at its start. A callout has the same line, an icon and its word, with no new colour | like | "Line, icon and word" |
| The space above a heading of a Markdown text is 89, 55 and 34 px. The owner had images of the 2 options | like | "Keep 89 px" |
| 1 step less for each heading level: 55, 34 and 21 px | not picked | — |
| Strong text has weight 500 in each component, not only in a Markdown text | like | "Yes, 500" |

- K-13 of [components.md](../design/components.md) has the rule of the quote and the callout. The answer names no colour for the line, so Q-2 of `specs/Callout.md` is open. Q-3 asks for the type style of the word.
- L-1 of [layout.md](../design/layout.md) has the rule of the space above a heading. T-2 of [type.md](../design/type.md) has the weight of strong text.

### Owner verdict on the fonts of the classic theme (2026-12-22)

The first measurement of the design system guide showed that no component of classic matches it with the system font. The question was: "Should the classic theme use the guide's fonts, Geist and Fragment Mono?"

| Option | Verdict | Words of the owner |
|---|---|---|
| Classic has Geist and Fragment Mono | like | "Use guide fonts" |
| Classic keeps the system font and JetBrains Mono | not picked | — |

- This verdict replaces "The fonts of the source too" and "The classic Button at weight 500" of the section "Owner verdicts on the classic theme (2026-12-22)".
- The classic Button takes weight 450 again (T-2), as the guide shows. Weight 500 was there because a static system font has no weight 450. The question did not name the weight, so the owner can still ask for 500.
- T-1 of [type.md](../design/type.md) and C-9 of [colour.md](../design/colour.md) have the rules.

### Owner verdict on the differences between the rules and the guide (2026-12-22)

The measurement found 17 more places where a rule and the design system guide disagree. Each had a recommended option. The question was: "Shall I fix the drifted components and follow the recommended column of the report?"

| Option | Verdict | Words of the owner |
|---|---|---|
| The guide: the light side colour and the dark text on the seal of classic | like | "Yes, fix them" |
| The guide: a compact Table, a caption for screen readers only, weight 500 for the first cell of a compact row | like | "Yes, fix them" |
| The guide: a Badge of 21 px, a padding of 7 px in the `AgentState`, 13 px from a picture to its caption | like | "Yes, fix them" |
| The guide: no gutter next to the side column, a muted label for a link of the `PartNav`, a line under each row of the `ProgressLog` | like | "Yes, fix them" |
| The rule: the muted grey as the subtle role of classic, and the lighter dark values of series 6 and of the state marks | like | "Yes, fix them" |
| The rule: the space above and below a heading, the width of a text and a heading, the padding of the quiet Button, a drawing for each icon size, the type role of a caption and of a card title | like | "Yes, fix them" |

- One recommended option was not possible. The guide draws the chart grey of classic at 45% of the classic text. That has 2.91:1 on the light page, and a mark needs 3:1. So the rule stays.
- Four values had no rule and no recommended option. The components follow the guide: the layout of a diff, the box of the `ProvenanceBadge`, the Lead on a phone and the padding of the side column. The owner did not see these 4 apart from the guide.
- The question did not name these points, but the components follow the guide there and so replace an earlier owner answer. The owner has not confirmed them yet. Each spec marks them "To confirm".

| Component | The earlier answer | The guide, built now |
|---|---|---|
| WorkSummary | The line is not a control, and only its open button is. The chevron turns 180 degrees | The whole line is the control. A right chevron turns 90 degrees |
| ProgressLog | A long title wraps. A chevron shows that a row opens | A long title ends with "…". The icon of the state, with no chevron |
| TaskCard | The title and the state in the first row. The branch in the sans font. The words of the facts show | The state and the age in the first row. The branch in Fragment Mono. Icons in place of the words |
| ProvenanceBadge | The name in the text colour | All text muted, in a box |
| InlineDiff, ChangePreview | The quiet fill on removed and added lines | The error wash and the done wash |
| BarChart | Bars of 34 px, a number on each bar, a scale end of 1.25 × the largest value | Bars that share the width, 1 number, the largest value at 78% of the height |
| DataTable | No number columns | The prop `columns` with number and code columns |

- C-9 of [colour.md](../design/colour.md), K-3, K-7 and K-11 of [components.md](../design/components.md), K-9 of [charts.md](../design/charts.md), K-10 of [images.md](../design/images.md), L-2, S-1 and S-5 of [layout.md](../design/layout.md), A-1, A-3 and A-5 of [agent-parts.md](../design/agent-parts.md) have the rules.

### Owner verdict on the page title over the mesh (2026-12-22)

The spec of the PageTitle had 8 open questions, each with a recommended option. The owner saw the recommended option of each one and answered for all of them: "accept recommended".

| Option | Verdict | Words of the owner |
|---|---|---|
| The 3 round fields of the design guide on the side colour, with its grain | like | "accept recommended" |
| Only 2 ink fields, or no grain in the first version | not picked | — |
| 89 px above and below the title, 55 px at its sides, 13 px to the lead | like | "accept recommended" |
| 144 px or 34 px above the title | not picked | — |
| A slot of the Frame for the page title, so the mesh reaches the edges | like | "accept recommended" |
| The label and the buttons go under the page title. The mesh holds only the title and the lead | like | "accept recommended" |
| The label and quiet buttons on the mesh, as in the design guide | not picked | — |
| A new type role for the title on a phone, from 880 px down | like | "accept recommended" |
| Own mesh values for classic with less strength, so the lead keeps its colour | like | "accept recommended" |
| The lead in the text colour in classic | not picked | — |
| The fade starts at 45% of the height, as in the design guide | like | "accept recommended" |

- These points come from the design guide, and no question named them: no grain on a phone, and 34 px, 21 px and 8 px of space on a phone. The spec marks them "To confirm".
- The guide has 16% in the seal field of classic dark, and the library has 12%. On the drawn page, 16% also passes C-5. The owner has not seen this measurement.
- C-9 of [colour.md](../design/colour.md), L-1 of [layout.md](../design/layout.md), T-2 and T-3 of [type.md](../design/type.md), S-1, S-2 and S-5 of [layout.md](../design/layout.md) have the rules.

### Owner verdict on the navigation of an app (2026-12-22)

The spec of the AppNav had 9 open questions, each with a recommended option. The owner answered for all of them: "accept recommended".

| Option | Verdict | Words of the owner |
|---|---|---|
| The current row has the page colour, the text colour and weight 500, as in the design guide | like | "accept recommended" |
| The 1 px line of a Link at the current row | not picked | — |
| Icons of 20 px in a row of 34 px | like | "accept recommended" |
| No underline on a row | like | "accept recommended" |
| 8 px of padding in a row and 3 px between rows | like | "accept recommended" |
| The top bar holds a button, the name of the page and 1 free slot | like | "accept recommended" |
| The list opens under the bar, over the page, with rows of 55 px | like | "accept recommended" |
| A panel of full height from the side | not picked | — |
| A long label wraps | like | "accept recommended" |
| The Frame does not cut its top bar | like | "accept recommended" |

- The button of the bar is the Button with an icon alone, so it has the quiet fill. The design guide draws the icon with no fill.
- No question named the look of a row of 55 px, the edge of the open list and the end of a long page name. The spec marks them "To confirm".
- K-11 of [components.md](../design/components.md), M-1 of [icons.md](../design/icons.md), S-1 and S-5 of [layout.md](../design/layout.md) have the rules.

### Owner verdict on pages from right to left (2026-12-22)

The render check found that code and counts change their order on a page from right to left. The question was: "Must the library support right-to-left pages?"

| Option | Verdict | Words of the owner |
|---|---|---|
| Pages from left to right only | like | "I do not support arabic, remove this feature" |
| Support for pages from right to left | not picked | — |

- The dotted ProgressBar loses its 2 rules for right to left, and the spec loses the line about them.
- The styles keep the logical properties, such as `inline-start`. They work the same from left to right.
- [design-system.md](../design-system.md#direction-of-the-page) gives the limit to the users of the library.

### Owner verdict on the colours in a code change (2026-12-22)

The owner looked at the code changes in the library. No component showed the colour of a colour value.

| Option | Verdict | Words of the owner |
|---|---|---|
| A sample of the colour next to its code | want | "I would like to have colour codes so I can see colour not just code" |
| The look of the design system guide for a code change | want | "the code changes component was not aligned with design guide also" |
| The swatch is a square and stands before the value | to confirm | — |

- A-6: a colour value in a line of a diff has a swatch of its colour. [agent-parts.md](../design/agent-parts.md) has the rule.
- The owner did not choose the place, the shape, the size of 13 px, the edge and the check pattern yet. The library builds the recommended option: square, before the value. The other options are round, and after the value.
- A swatch after the value stands between the value and its `;`. A square swatch has the shape of the marks of a Badge and of a Legend.
- A-5: the 2 quiet buttons of a part are 5 px apart, as in the design system guide.
- Two differences from the guide stay. The sign "-" has no line through it, so a reader can see it. A same line starts under the code and not under the sign, so the indent of the code is right.

### Owner verdict on the questions of the Card, the EmptyState, the ErrorNote, the LineChart and the AgentLine (2026-12-22)

The specs of the 14 missing parts gave options for each question, with one recommended option. The owner answered all of them at once.

| Option | Verdict | Words of the owner |
|---|---|---|
| Card: an `article`, a seal button in the slot `actions`, and no shared component with the TaskCard and the ChangePreview | like | "Accept recommended" |
| EmptyState: the dashed line, a padding of 34 px and 21 px, a text of 5 columns or less, centred parts | like | "Accept recommended" |
| ErrorNote: 2 lines and 13 px, the icon of 20 px in the error colour, the button under the text on a phone, the full stop from the page | like | "Accept recommended" |
| LineChart: a line of 1 px, a dot of 8 px, no axis line, the first and the last time, a visible title, one line only | like | "Accept recommended" |
| AgentLine: a component of its own, words with no mark, one icon in an error, rendered by the ChangePreview | like | "Accept recommended" |

- K-4, K-5 and K-6 of [components.md](../design/components.md), K-9 of [charts.md](../design/charts.md) and A-5 of [agent-parts.md](../design/agent-parts.md) have the rules.
- Three values had no option in the specs. The library sets them, and the owner has not seen them apart: the 440 px where the button of the `ErrorNote` moves, the count of guides of the LineChart, and the state done of the `AgentLine` after Discard.

### Owner verdict on the control of the WorkSummary (2026-12-22)

The whole line of the WorkSummary is the button in the design guide and in the library. An earlier answer said that only its open button is a control.

| Option | Verdict | Words of the owner |
|---|---|---|
| The whole line is the control | like | "Keep whole line" |
| Only the open button is a control | not picked | — |

- This verdict replaces the earlier answer for the control in the row WorkSummary of the section "Owner verdict on the differences between the rules and the guide (2026-12-22)". The turn of the chevron is still to confirm.
- A-5 of [agent-parts.md](../design/agent-parts.md) has the rule. Its text did not change, because it already says that the whole line is the control.

### Owner verdicts on the Field, the Checkbox and the ChatBubble (2026-12-22)

The specs of the 14 missing parts asked these questions. The owner accepted the recommended option of each one in the coordinator session.

| Option | Verdict | Words of the owner |
|---|---|---|
| The label of a field has the Label role in the text colour | like | "accept recommended" |
| The label of a field has the Small role, with no change of case | not picked | — |
| A field has no fill | like | "accept recommended" |
| A field has a new ground colour, white in light mode and `#1F1F1F` in dark mode, as in the guide | not picked | — |
| The message of an invalid field sits above the help text, and the help text stays | like | "accept recommended" |
| The message takes the place of the help text | not picked | — |
| No text area of more than one line in the first version of the Field | like | "accept recommended" |
| A prop `rows` that renders a `textarea` | not picked | — |
| A field has no change on hover, and the disabled look of a button | like | "accept recommended" |
| A field has the strong edge on hover | not picked | — |
| The page writes in the label that a field is required | like | "accept recommended" |
| The Field adds a sign for a required field | not picked | — |
| A field is 34 px high on each screen | like | "accept recommended" |
| A field is 55 px high for a finger | not picked | — |
| A check box is 16 px, with corners of 3 px | like | "accept recommended" |
| A check box of 21 px, corners of 5 px, or square corners | not picked | — |
| No invalid check box and no box for "some of the group" in the first version | like | "accept recommended" |
| The invalid state of the Field on a check box | not picked | — |
| A message of the user has the card ground at the end side | like | "accept recommended" |
| A message with no ground, and only the author in the Label role | not picked | — |
| A message has a padding of 5 px and 13 px and corners of 13 px, as in the guide | like | "accept recommended" |
| A message has the values of a control: 34 px high, corners of 8 px | not picked | — |
| A message takes 80% of the chat column or less | like | "accept recommended" |
| A message takes 8 of 13 parts of the column | not picked | — |
| 8 px between 2 messages of the same writer, and 21 px when the writer changes | like | "accept recommended" |
| 8 px between all messages | not picked | — |
| The page renders the list of messages, a native `ol` | like | "accept recommended" |
| A component for the list, with `role="log"` | not picked | — |

- K-4 of [components.md](../design/components.md), A-3 of [agent-parts.md](../design/agent-parts.md), L-3 and L-5 of [component-rules.md](../design/component-rules.md) have the rules.

### Owner verdicts on the parts on top of the page (2026-12-22)

The specs of the Dialog, the Menu, the Toast and the Composer asked for values that no rule gave. Each question had a recommended option. The owner answered them together.

| Option | Verdict | Words of the owner |
|---|---|---|
| Menu Q-1 A: 1 soft shadow for the Menu and the Toast: 8 px down, 21 px blur, 12% black | like | "Accept recommended" |
| Menu Q-2 A: 5 px in the list, 8 px in an entry, 8 px from the button to the list | like | "Accept recommended" |
| Menu Q-3 A: the focus ring inside the edge of an entry | like | "Accept recommended" |
| Dialog Q-3 A: a shadow under the Dialog and no line: 13 px down, 34 px blur, 16% black | like | "Accept recommended" |
| Dialog Q-4 A: a flat scrim with its own value in each mode | like | "Accept recommended" |
| Menu Q-4 A: an entry has ink at 7% on hover | like | "Accept recommended" |
| Menu Q-5 A: the list is as wide as its longest label, 144 px or more | like | "Accept recommended" |
| Menu Q-6 A: an action that the user cannot undo looks as each other entry, last in the list | like | "Accept recommended" |
| Dialog Q-1 A, Q-2 A: the title has the role H3, and the fill is the surface | like | "Accept recommended" |
| Dialog Q-5 A: the dialog rises 10 px in 200 ms | like | "Accept recommended" |
| Dialog Q-6 A: 5 columns of the grid, and the full width less 21 px at each side below 880 px | like | "Accept recommended" |
| Dialog Q-7 A: no sheet at the bottom edge | like | "Accept recommended" |
| Toast Q-1 A: it stays until the user closes it, and it has a button to close | like | "Accept recommended" |
| Toast Q-2 A: at the bottom, at the start side, 21 px from each edge | like | "Accept recommended" |
| Toast Q-3 A: the mark in the colour of the state done | like | "Accept recommended" |
| Toast Q-5 A: the name Toast | like | "Accept recommended" |
| Composer Q-1 A: the Button shows an icon alone, in 34 by 34 px, with the label for a screen reader | like | "Accept recommended" |

- L-3 and L-4 of [component-rules.md](../design/component-rules.md), K-1, K-4 and K-8 of [components.md](../design/components.md) and C-10 of [colour.md](../design/colour.md) have the rules.
- The answer names no share for the scrim. A review board shows 3 values in each mode, and C-10 marks the 2 shares as open until the owner picks.
- No rule and no answer names the icon alone on a large Button. The build uses the height of the large control, 55 by 55 px.

### Owner verdicts on the Composer (2026-12-22)

The spec of the Composer asked 8 questions. The owner accepted the recommended option of each one in the coordinator session. The first question, the icon alone, is in the section on the parts on top of the page.

| Option | Verdict | Words of the owner |
|---|---|---|
| Send is a quiet button, not the seal of the guide | like | "accept recommended" |
| Send has the seal when the page has no other seal button | not picked | — |
| Stop is a second button next to Send while an agent works | like | "accept recommended" |
| Stop takes the place of Send, or there is no Stop button | not picked | — |
| The composer grows to 5 lines, then it scrolls | like | "accept recommended" |
| The composer grows with no end | not picked | — |
| The aura has its own tokens, with the times of A-4 and the size and the blur of the guide | like | "accept recommended" |
| The numbers of the aura in the style | not picked | — |
| The focus ring is outside the aura and always shows | like | "accept recommended" |
| The aura stops while the composer has the focus | not picked | — |
| The working text of the composer is muted, with a band in the text colour | like | "accept recommended" |
| The band of the `AgentState`, from the text colour to muted | not picked | — |
| The composer has no fill, as a field | like | "accept recommended" |

- A-4 and A-5 of [agent-parts.md](../design/agent-parts.md) have the rules.
- 3 s for each pulse and a stop after 5 s do not fit: the second pulse has only 2 s. The build makes the second pulse in 2 s, so the strength ends at 14% with no jump. The owner has not confirmed this yet.

### Owner verdicts on the look check in Storybook (2026-12-23)

The owner looked at each story of the library and at the pages of the guide in Storybook.

| Option | Verdict | Words of the owner |
|---|---|---|
| The look of the components | like | "the component looks great" |
| The guide in the order of the first design system guide | dislike | "The guides are organised wrong" |
| A clear difference between a component and a composition | want | "I do not see where is atomic component and where is composition" |
| A subgroup for the parts of a form in the group Components | want | "it would be better to has subgroup in component that are use for forms parts, as you did with agent parts" |

- No value of a rule changed. [Record 0023](../adr/0023-guide-in-storybook-order.md) has the new order of the guide and the 2 levels of parts.
- [The README of the design system](../design/README.md) lists the 11 sections and the file of each rule.
- [The design standard](../standard/design-standard.md#components-and-compositions) tells a component from a composition.

### Owner verdict on the agent aura (2026-12-23)

The owner said that the aura around the Composer is hard to see in the light theme, and that each control must be able to show it. Then the owner saw 3 options as images, around 7 controls, in both modes and both themes.

| Option | Verdict | Words of the owner |
|---|---|---|
| The aura of the first design system guide, around the Composer only | dislike | "this overlay is not really visible (has low contrast in light theme) and MUST be applicable to any controls" |
| A: a line of 2 px from the seal to the working colour, with a soft light in the 2 colours | like | "Option A" |
| B: a band of 5 px in a wash of the working colour, with a line of 2 px and no seal | not picked | — |
| C: a line of 2 px in the working colour, 3 px from the control, with a seal part that goes around 2 times | not picked | — |

- A-4 of [agent-parts.md](../design/agent-parts.md) has the rule. C-6 of [colour.md](../design/colour.md) has the contrast of the line.
- A keeps the 2 colours of the first aura and is the easiest to see. Its seal side can look like a second focus ring. So the focus ring stays outside the aura, with a gap of 3 px.
- B was the recommended option: nothing in it looks like a focus ring. It loses the seal colour.
- C has the lightest look. Its line is thin, and only 1 corner has the seal colour.
- The second pulse of the first aura had 2 s, not 3 s. The new motion has 2 equal pulses, so that open point is closed.

### Owner verdict on where the aura goes, and on its stories (2026-12-23)

| Option | Verdict | Words of the owner |
|---|---|---|
| The aura around each part: a text, a card, a table, a chart | dislike | "it is glowing only around controll elements that triger action , no around element that show data" |
| 1 story with the aura around many parts, and 1 with a start button for 4 auras | dislike | "Aura group is too noisy" |
| 1 story for each control, with buttons for its states | want | "show story per control", "have state toggle: focus, start stop, disabled" |

- A-4 of [agent-parts.md](../design/agent-parts.md) says now: only around a control that starts an action or takes a value.

### Owner verdict on the current part in the navigation (2026-12-23)

The owner showed a page with a long text. Its side column shows the progress of reading. In the list of parts, the current part has the full text colour and the other parts are muted. The owner marked the current part in the picture with a red pen.

| Option | Verdict | Words of the owner |
|---|---|---|
| A side column that shows the progress of reading, with the current part in the text colour and the other parts muted | want | "progress bars in navigation that indicate progress of reading" |

- K-11: the link of the current part in the PartNav and its number have the text colour. The other links stay muted. [components.md](../design/components.md) has the rule.
- The line at the start of the current link stays, so colour is not the only sign (WCAG 1.4.1).
- The verdict does not name the Toc. All links of a Toc have the text colour (K-11), so its current link has it too. The other links of a Toc are not muted.

### Owner verdict on 9 more icons (2026-12-25)

The owner gave a picture of an app and asked: "when U finish, check If you have those icons". The library had 9 of its 18 icons. The owner saw the 9 other icons next to the nearest drawings of Fluent System Icons.

| Option | Verdict | Words of the owner |
|---|---|---|
| `panel_bottom`, `options`, `book_open`, `text_align_left`, `data_pie`, `tag`, `organization`, `checkbox_checked` and `history`, regular | want | "Yes, add the 9" |

- M-2: the library has 74 icons. [icons.md](../design/icons.md) has the rule.
- The set has no 16 px drawing of `panel_bottom`. At 16 px, `layout_row_two` takes its place: a square with a line in the middle.

### Owner verdict on the side columns and the current part (2026-12-26)

The owner gave 4 requests for the side columns of a long document page with a PartNav and a ProgressBar.

| Option | Verdict | Words of the owner |
|---|---|---|
| The 1 px line at the start of the current link in the PartNav | dislike | "I do not like vertical line remove it" |
| The `dotted` ProgressBar in the side column | like | "use pixelated progressbar" |
| Side columns of 3 of 13 parts, which grow with the screen | dislike | "sidebars can be shorter to give more space for main content" |
| Side columns that the user can resize and collapse | want | "side bars can change width and collapse" |

- K-11 of [components.md](../design/components.md): the current link of the PartNav has no line. This replaces the point of 2026-12-23 that the line stays.
- The text colour and `aria-current` now mark the current part. The muted and the full text colour have a contrast of 2.9:1 to each other on the side ground. So a person who cannot see that difference has the counter of the ProgressBar and the headings. Forced colours add an underline.
- The verdict names the PartNav only. The Toc and other lists of Links keep the line, because it is their only visible mark.
- S-6 of [layout.md](../design/layout.md) has the widths and the controls. The start widths, 248 px and 198 px, come from the page of the request.
- `dotted` is a look of the ProgressBar since 2026-12-22 (K-12). The default stays `plain`.

### Owner verdict on the total row of a table (2026-12-27)

A page showed 3 looks for a total row at the end of a Table, each with a comfortable and a compact table.

| Option | Verdict | Words of the owner |
|---|---|---|
| A: bold end. The total has weight 500, and the row has no line of its own | want | "Implement all" |
| B: an ink line above the total | not picked | — |
| C: the last sum in the size of an H3, with a small name | not picked | — |

- K-7 of [components.md](../design/components.md) has the rule.
- "Implement all" is the answer to a page that recommended option A for this part.
- B changes L-4, which keeps the ink line for a selected item. C uses 26 px in weight 500 for a number, and T-2 has that style for headings only.

### Owner verdict on the top bar of a wide window (2026-12-27)

A page showed 3 looks for a top bar at the top of an app, each with an open account menu, and with more pages than fit.

| Option | Verdict | Words of the owner |
|---|---|---|
| A: the side column laid flat, on the side colour, with the same navigation rows | want | "Implement all" |
| B: on the page colour, with 1 line under the bar and an ink line under the current page | not picked | — |
| C: place and tools: a bar over the content with the place of the page, next to the side column | not picked | — |

- S-1 and S-5 of [layout.md](../design/layout.md) have the rule.
- "Implement all" is the answer to a page that recommended option A for this part. Its reason: the links look the same in the side column, on a phone and in the bar.
- C keeps the side column, so it does not help an app that has none.

### Owner verdict on 3 parts of a form (2026-12-27)

The owner saw a page with 2 or 3 looks for each open part, each with its states and long texts. One look of each part had the mark "Recommended".

| Option | Verdict | Words of the owner |
|---|---|---|
| Summary of the errors, A: a list with the full texts | want | "Implement all" |
| Summary of the errors, B: 1 sentence that only names the fields | not picked | — |
| Some chosen, A: a dash in a box full of ink | want | "Implement all" |
| Some chosen, B: a small square in an empty box | not picked | — |
| Field that an agent filled, A: a line under the field | want | "Implement all" |
| Field that an agent filled, B: a mark in the field and a grey value | not picked | — |
| Field that an agent filled, C: the old value and a button to undo | not picked | — |

- "Implement all" means each part with its recommended option.
- K-5 of [components.md](../design/components.md) has the rule of the summary. K-4 has the rules of the check box and of the filled field.
- K-4 said before that a check box has no state for "some of the group". The verdict changes that point.
- M-2 of [icons.md](../design/icons.md): the dash is the icon `subtract`, so the library has 75 icons.

### Owner verdict on the button that sends and the name of the agent (2026-12-27)

The owner saw a page of options for the looks that no rule gave, each with 1 recommended option. The answer was "Implement all": each part gets its recommended option. 2 of these looks are here.

| Option | Verdict | Words of the owner |
|---|---|---|
| A button that sends changes its label to new words. It is as wide as its longer label | want | "Implement all" |
| The name of the agent is one more fact of a `TaskCard`, above the branch | want | "Implement all" |

- K-2 of [component-rules.md](../design/component-rules.md) has the row "Sending". This closes Q-15 of the [Button](../../specs/Button.md).
- A-5 of [agent-parts.md](../design/agent-parts.md) has the line of the agent.
- The options that the owner did not choose are under "Not in the direction" in [direction.md](direction.md) and under "Avoid" in [agentic-ui.md](agentic-ui.md).

### Owner verdict on toggles, code colours and page fixes (2026-12-27)

A site that uses the library fixed 7 general problems in its own code. The owner asked for specs, so that the library fixes them: "all toggle buttons must have toggle state". The owner then picked an option for each open point.

| Option | Verdict | Words of the owner |
|---|---|---|
| The ink fill of K-1 for each toggle that is on or open | want | "Ink fill when on" |
| The rule for each on and off button and each open and close button, and a ModeSwitch that is a pressed toggle | want | "Also change ModeSwitch" |
| The ink fill on the full line of an open WorkSummary, with a padding of 13 px at each side | want | "Ink fill" |
| Code colours as tokens of the library, with a highlighter that the app brings | want | "Colour tokens in the kit" |
| Short cells and short IDs on 1 line, the full width as an option, and a name for each CopyButton | want | The owner approved the plan that lists them |

- K-1 and K-7 of [components.md](../design/components.md), L-2 and S-6 of [layout.md](../design/layout.md), and C-11 and S-4 of [colour.md](../design/colour.md) have the rules.
- The ModeSwitch verdict replaces the answer of 2026-12-24 that the button shows the current mode.
- The owner confirmed the values of C-11 on 2026-12-28. See the verdict of that day.
- [site-fixes.md](site-fixes.md) lists each fix with its spec, its files and its tests.

### Owner verdict on a live docs site (2026-12-28)

The owner reviewed the docs site of an app that uses the library. The session that built the site sent the words of the owner to this record. The spelling is corrected.

| Option | Verdict | Words of the owner |
|---|---|---|
| Side columns that start wider: 277 px and 307 px | want | "can you make sidebars with a bit bigger initially?" |
| The items of a side column on 1 line | want | "the sidebars list items should be one line" |
| The number of a part in its title | want | "main header must have numbers as well" |
| A Kicker and a Lead for each part | dislike | "no need to add small explanation to under the header" |
| Column names on 1 line | want | "table headers must have always one line" |
| The cells of a row on 1 text line | want | "align text in tables vertical" |
| The Copy button in the code block | want | "copy button must be in the code block" |
| A Copy button for each command, also in a sentence | want | "all invocable command must be a code block able to copy" |
| Code in a sentence with the font of the sentence, in italics and with a colour | want | "do not change the font, a little different colour and the cursive is fine" |
| A page title as a landing area, with a larger mesh | want | "I expect there to have title like a little landing page then sections", "make the glowing area bigger" |
| Where the tall mesh can be: landing areas only, not each screen and not 1 site | want | "Landing areas only" |
| The top bar of a phone is glass, as an exception to S-3 | want | "can" |
| A number on each bar of a BarChart | want | "shows" |
| The note of a table row opens with a press on the row, not with a button in the first cell | want | "Press on the row" |
| The 27 smaller choices of the site fixes, each with its recommended pick | want | "Accept all" |
| Body text with the full width as the default | want | "full width" |
| The code colours of C-11 | like | "correct" |
| Small text of 14 px in place of 13 px | not picked | "check design guide". T-2 and the verdict of 2026-12-22 keep 13 px |

- S-6 of [layout.md](../design/layout.md), K-7 and K-11 of [components.md](../design/components.md), T-1 of [type.md](../design/type.md) and C-11 of [colour.md](../design/colour.md) have the rules.
- The start widths replace those of 2026-12-26, "sidebars can be shorter to give more space for main content". The least width and the largest width stay.
- The place of the Copy button replaces the answer of 2026-12-22, a row above the block.
- The full width replaces the limit of 672 px as the default (L-2). The limit stays as an option of a page.
- The numbers replace the answer of 2026-12-22 that only the marked bar has a number (K-9 of [charts.md](../design/charts.md)).
- "Accept all" covers each question of the specs that has these words as its answer. It includes 3 that change an earlier rule: a header row that can stay in place, a hover fill on each body row, and a drawing that scrolls in its own box.
- The glass is for the top bar of a phone only. The dislike of the glass toolbar (C3) stays for each other part.
- S-2 and T-3 have the landing area as an exception (Q-10 of `specs/PageTitle.md`). The tall mesh is as high as the window (Q-11 of that spec).
- [site-fixes.md](site-fixes.md) lists each fix and each open question.

### Owner verdict on the built site fixes (2026-12-29)

The owner read a list of the faults and the choices that the build found, and answered each point.

| Point | Verdict | Words of the owner |
|---|---|---|
| The glass top bar stays at 60%, also in classic dark, where its text has 3.72:1 on white content | like | "keep glass effect" |
| After a copy, the check mark of the InlineCommand is over the start of the next word for 1.5 s | accepted | "OK" |
| A link to a hidden row turns on the first chip of the FilterBar and keeps the search text | accepted | "OK" |
| The ModeSwitch breaks its props, so its changeset is `major` | accepted | "OK" |
| The lead on a tall mesh has the text colour. K-9 does not name the BarList. No rule gives the space between the Cards and the first Part of a landing area | accepted | "OK" |

- S-3 of [layout.md](../design/layout.md) has the exception for the classic theme. The limit of C-5 stays for each other text.

### Owner verdict on the ModeSwitch (2026-12-30)

The owner sent a picture with the 2 states of the ModeSwitch: a sun on the quiet fill in the dark mode, and a moon on the quiet fill in the light mode.

| Option | Verdict | Words of the owner |
|---|---|---|
| A button with an icon alone: a sun in the dark mode, and a moon in the light mode | want | "proper states for light dark mode switcher" |
| The quiet fill in both modes, with the icon in the text colour | want | The picture shows it |

- K-1 of [components.md](../design/components.md), S-4 of [colour.md](../design/colour.md) and M-2 of [icons.md](../design/icons.md) have the rules. The library now has 77 icons.
- The verdict replaces 2 answers for the ModeSwitch: words only (2026-12-22), and the ink fill in the dark mode (2026-12-27).
- The one label and `aria-pressed` of 2026-12-27 stay. The label is now only for a screen reader.
