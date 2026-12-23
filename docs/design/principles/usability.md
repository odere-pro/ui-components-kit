---
description: "Usability heuristics for the design library, each with a source and an example in a component."
tags: [principles, usability]
timestamp: 2026-12-20T21:50:00Z
---

# Usability

Bottom line: the interface always shows its state, always gives a way out, and keeps one pattern for one job. Each element must earn its place.

| Principle | Source | Example in a component |
|---|---|---|
| Show what the system does, and respond to each action at once. | [NN/g: Visibility of system status](https://www.nngroup.com/articles/visibility-system-status/) | `Button` shows a pressed state at once. While a request runs, it shows a busy state and keeps its label. |
| Give a clear way out of each state: back, cancel, close or undo. | [NN/g: User control and freedom](https://www.nngroup.com/articles/user-control-and-freedom/) | A `Toast` after a delete has an "Undo" action. A `Dialog` always has a visible button to cancel, and Escape closes it (K-8). |
| Follow the conventions of the web and the platform. Use one pattern for one job in the whole product. | [NN/g: Consistency and standards](https://www.nngroup.com/articles/consistency-and-standards/) | A `Link` always looks like a link. It never looks like a `Button`. |
| Prevent slips with constraints, good defaults and input formats that accept variation. | [NN/g: Preventing user errors (slips)](https://www.nngroup.com/articles/slips/) | `DateField` accepts more than one date format. `NumberField` refuses letters and keeps the typed value. |
| Show the options, so that people recognise them and do not have to remember them. | [NN/g: Recognition and recall](https://www.nngroup.com/articles/recognition-and-recall/) | `CommandPalette` lists recent commands and shows the shortcut of each command. |
| Give shortcuts to experts. The shortcuts must not get in the way of new users. | [NN/g: Flexibility and efficiency of use](https://www.nngroup.com/articles/flexibility-efficiency-heuristic/) | `Menu` items show their key binding in a muted style on the right. |
| Each element must earn its place. Decoration must never hide the content. | [NN/g: Aesthetic and minimalist design](https://www.nngroup.com/articles/aesthetic-minimalist-design/) | `Card` has a fill, and no border, no shadow and no gradient (K-6). Space makes the groups inside it. |
