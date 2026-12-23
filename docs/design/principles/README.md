---
description: "The principles of the design library: the 7 principles of its look, and the UX and UI principles in 8 areas, each with a source and an example in a component."
tags: [design, principles, readme]
timestamp: 2026-12-20T21:50:00Z
---

# Principles

Bottom line: each component, pattern and page of the library follows these principles. They are the 7 principles of the look, and the user experience (UX) and UI principles of 8 areas. The design standard in `docs/standard/` cites them.

## The 7 principles of the look

| ID | Principle | Rule |
|---|---|---|
| P-1 | Ink on paper | Warm greys made of ink diluted in paper. Most of the page stays empty, so the content leads |
| P-2 | One seal | English Red is the one colour. One seal button for each page, plus one in an open dialog (C-3), and the seal marks the one value that matters |
| P-3 | Quiet by default | Every other button is quiet: ink at 7%, no visible border. A part has a fill or a border, never both |
| P-4 | Golden ratio | Spacing, the grid, the type sizes and the padding of each component use Fibonacci steps |
| P-5 | Two modes | Light and dark are equal. The app follows the system setting. Print is a third mode: ink on white paper (C-8) |
| P-6 | Agents in words | An agent shows its state in words. Its light shows only while it works |
| P-7 | Plain errors | An error shows the error icon and the word, never a coloured row |

## UX and UI principles

Each principle has a summary in our own words, one source and one example in a component.

| File | What it holds | Count |
|---|---|---|
| [usability.md](usability.md) | Usability heuristics | 7 |
| [hierarchy.md](hierarchy.md) | Gestalt and visual hierarchy | 6 |
| [type-and-space.md](type-and-space.md) | Typography and spacing systems | 11 |
| [colour-and-contrast.md](colour-and-contrast.md) | Colour and contrast, also dark mode | 8 |
| [interaction-and-motion.md](interaction-and-motion.md) | Feedback timing, progress and motion | 8 |
| [accessibility.md](accessibility.md) | WCAG 2.2 level AA and the WAI-ARIA Authoring Practices | 11 |
| [content.md](content.md) | Content design: labels, buttons and error messages | 7 |
| [agentic-ui.md](agentic-ui.md) | Agent UI: progress, tool activity, approvals, trust and failure | 11 |

## Rules for this folder

- Write each principle in our own words. Do not repeat the text of a source.
- Give one primary source for each principle. Prefer the original source, for example the W3C, Nielsen Norman Group (NN/g), the GOV.UK design team, Microsoft and Google.
- Give one example of the principle in a component of this library.
- A component name in an example is a proposal. The component list of the standard is the authority.
- A principle does not choose a colour, a font or a scale. The other sections of [the design system](../README.md) hold those values.
- A principle that the library does not follow keeps its text. Its example starts with "Rejected" and the ID of the rule that says why. "Rejected in part" names the part.
- An example shows how a principle can apply. If an example gives another value than a section of the design system, the section is correct. For example, the space steps are Fibonacci numbers, not an 8 px base.

## What the research could not verify

- Material Design, the Apple Human Interface Guidelines and the PAIR index page load their text with scripts. The researcher did not get their text, so they are not cited here.
- No free primary source for the grid method of Josef Müller-Brockmann or for ma was found. The NN/g grid article covers the grid part.
- APCA (Accessible Perceptual Contrast Algorithm) is a draft. It is information only and is not part of the Web Content Accessibility Guidelines (WCAG) 2.2.
