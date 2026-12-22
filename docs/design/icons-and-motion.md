---
description: "The icons and the motion of the library: Fluent System Icons in the regular style, its sizes and the 65 icon names, the motion tokens and the scrollbar."
tags: [design, icons, motion]
timestamp: 2026-12-21T12:21:30Z
---

# Icons and motion

Bottom line: the library uses Fluent System Icons, the regular style, at 16 px in a control and 20 px alone. Motion is short and quiet. A hover fades in 150 ms, new content rises 10 px as it fades in, and a page changes with no motion.

## Icons (M-1)

| Part | Rule |
|---|---|
| Set | Fluent System Icons, regular. Package `@fluentui/svg-icons`, licence `MIT` |
| Drawing | Each line is a filled shape with round ends. Each size has its own drawing, so a thin line stays sharp |
| Colour | The colour of its text. A quiet button uses a muted icon |
| Label | An icon alone needs a text label for a screen reader |

| Size (px) | Use |
|---|---|
| 16 | In a control of 34 px, next to text of 16 px, with a gap of 8 px |
| 20 | Alone, in a large control of 55 px, or in a row of icons |

- Exception: an icon in a row of the `AppNav` is 20 px, also in a row of 34 px. The icons form a column that the eye scans.

## The 65 icon names (M-2)

The name is the name in the package, at 20 px in the regular style. In the row of the search icon, the package uses the row name as the icon name. The project vocabulary does not allow that word as a code name, so the table does not repeat it.

The set has no 16 px drawing of share and terminal. At 16 px, share uses `share_16_regular` and terminal uses `window_dev_tools_16_regular`. At 20 px, they use `share_ios_20_regular` and `window_console_20_regular`.

| Group | Icon: package name |
|---|---|
| Navigation and app | sidebar left: `panel_left` · back: `chevron_left` · forward: `chevron_right` · chat search: `chat_bubbles_question` · code: `code` · share: `share_ios` · list: `text_bullet_list_ltr` · palette: `color` · bot: `bot` · capabilities: `shapes` · message: `chat` · artifacts: `document_copy` · scheduled job: `clock_alarm` · search: the row name · pin: `pin` · filter: `filter` · home: `home` · add: `add` · cloud download: `cloud_arrow_down` · more: `more_horizontal` · plug: `plug_connected` · open menu: `chevron_down` · microphone: `mic` · send: `arrow_up` · settings: `settings` · layout: `board` · chats: `chat_multiple` · switch: `arrow_swap` · sidebar right: `panel_right` |
| States and feedback | check: `checkmark` · close: `dismiss` · warning: `warning` · error: `error_circle` · info: `info` · help: `question_circle` · loading: `spinner_ios` · notification: `alert` |
| Actions | edit: `edit` · delete: `delete` · copy: `copy` · download: `arrow_download` · open outside: `open` · refresh: `arrow_clockwise` · run: `play` · stop: `stop` · undo: `arrow_undo` · link: `link` · show: `eye` · hide: `eye_off` · attach: `attach` · sort: `arrow_sort` |
| Objects and agents | terminal: `window_console` · file: `document` · folder: `folder` · user: `person` · lock: `lock_closed` · calendar: `calendar` · time: `clock` · branch: `branch` · database: `database` · chart: `data_bar_vertical` · sparkle: `sparkle` · tool: `wrench` · menu: `navigation` · globe: `globe` |

## Motion (M-3)

| Motion | Rule | Token |
|---|---|---|
| Hover | The fill of a row or a button fades in and out | 150 ms, `cubic-bezier(.4, 0, .2, 1)` |
| New content | A new message, a dialog or a toast rises 10 px as it fades in. A dialog and a toast go at once | 200 ms, `cubic-bezier(.165, .84, .44, 1)` |
| Menus and popovers | The menu grows from 92% and 6 px lower, with a small overshoot. It closes at once | 450 ms, `cubic-bezier(.34, 1.3, .64, 1)` |
| Working text | A light band moves once across the words of each new step. No spinner | 2 s, linear |
| Agent aura | See [agent-parts.md](agent-parts.md) | 8 s turn that stops after 5 s, 3 s pulse for 5 s, 450 ms fade |
| Scroll to a target | The view scrolls smoothly | `scroll-behavior: smooth` |
| Page change | The new page replaces the old one at once | No transition |

- New content rises `distance.enter`. A menu grows from `scale.menu` and starts `distance.menu` lower.

## Scrollbar (M-4)

- A thin thumb in the line colour, on a clear track: `scrollbar-width: thin`.
- With a pointer that can hover, it turns to the subtle ink while you point at the scroll area: light `#D5D4D0` to `#868583`, dark `#333333` to `#6D6D6D`.
- The space for it stays reserved: `scrollbar-gutter: stable`.

## Reduced motion (M-5)

When the system asks for less motion, these rules apply:

- Transitions and animations stop.
- Smooth scroll becomes an instant jump.
- Working text stays still in ink, and the state word still shows "working". The working text of the composer stays muted (A-4 of [agent-parts.md](agent-parts.md)).
- The agent aura stands still (A-4 of [agent-parts.md](agent-parts.md)).
- The tokens set each duration to 0 s, the working band and the aura too, in one `prefers-reduced-motion` block.
