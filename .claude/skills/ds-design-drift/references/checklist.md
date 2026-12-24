# Manual checklist

Bottom line: code cannot check these rules. Answer each question with yes or no for the component or the screen. Each "no" is a finding with its ID. The full rule is in [rules.md](rules.md).

## Every component

| ID | Question |
|---|---|
| P-2, K-1 | Does the page have one seal button or fewer, plus one in an open dialog (C-3)? |
| P-3, L-4 | Does each part have a fill or a visible border, not both? |
| L-3 | Is the padding one Fibonacci step, and is each gap inside one step smaller? |
| L-3 | Is a control 34 px high, or 55 px for a large control, with its border inside the size? |
| L-4 | Is the focus ring the seal colour, 2 px wide, 2 px out, on `:focus-visible` only? |
| C-3 | Is the seal only a fill, the focus ring or one mark, and never text? |
| C-6 | Is the subtle grey only on the control edge and icons, never on text? |
| C-7 | Does each chart series use its colour of C-7, the light value in light mode and the dark value in dark mode? |
| K-2 | Do hover, pressed, focus and disabled match the table of button states? |
| M-1 | Is each icon from the set, 16 px in a control or 20 px alone, in the colour of its text? |
| M-1 | Does an icon alone have a text label for a screen reader? |
| P-5, S-4 | Does the component work in light mode and in dark mode with the same names? |

## States, errors and agents

| ID | Question |
|---|---|
| P-7, K-5 | Does an error show the error icon and the word "Error", with no wash on the row? |
| K-4 | Does an invalid field show the error edge, the error icon and the word "Invalid"? |
| K-4 | Is a checked box ink, not the seal? |
| C-4, A-2 | Does each agent state show its word, with the wash and the square as a second cue only? |
| A-2 | Is there no spinner alone as a state? |
| A-3 | Is text that an agent wrote muted ink under a `ProvenanceBadge`? |
| A-4 | Does the agent aura show only while an agent works on the control, with the words of the state next to it and the focus ring 3 px outside its line? |
| A-5 | Is `ProgressLog` free of fill and border, with rows of 34 px? |

## Pages and screens

| ID | Question |
|---|---|
| T-3, S-2 | Does only an app screen have the 110 px title and the mesh? Does a document use H1? |
| S-2 | Does small text on the mesh use the text colour, not the muted colour? |
| L-2 | Does the app screen use 3 + 10 columns, and the chat and the change 2 equal columns? |
| S-3 | Is there no glass, no bento tile and no coloured row? |
| S-5 | At 390 px, does the navigation become a top bar of 55 px, with the chat above the change? |
| K-9 | Is a chart grey ink with the seal on one value only, at 1.618 to 1 or with the BarChart label exception? |
| K-10 | Does a picture keep its tones, in a 1 px frame with corners of 13 px? |
