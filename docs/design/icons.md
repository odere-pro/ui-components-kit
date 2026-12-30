---
description: "The icons of the library: Fluent System Icons in the regular style, the 2 sizes and the 78 icon names."
tags: [design, icons]
timestamp: 2026-12-21T12:21:30Z
---

# Icons

Bottom line: the library uses Fluent System Icons, the regular style, at 16 px in a control and 20 px alone. Motion is in [component-rules.md](component-rules.md).

## Icons (M-1)

| Part | Rule |
|---|---|
| Set | Fluent System Icons, regular. Package `@fluentui/svg-icons`, licence `MIT` |
| Drawing | Each line is a filled shape with round ends. Each size has its own drawing, so a thin line stays sharp |
| Colour | The colour of its text. A quiet button uses a muted icon. The `ModeSwitch` is an exception (K-1 of [components.md](components.md)) |
| Label | An icon alone needs a text label for a screen reader |

| Size (px) | Use |
|---|---|
| 16 | In a control of 34 px, next to text of 16 px, with a gap of 8 px |
| 20 | Alone, in a large control of 55 px, or in a row of icons |

- Exception: an icon in a row of the `AppNav` is 20 px, also in a row of 34 px. The icons form a column that the eye scans.

## The 78 icon names (M-2)

The name is the name in the package, at 20 px in the regular style. In the row of the search icon, the package uses the row name as the icon name. The project vocabulary does not allow that word as a code name, so the table does not repeat it.

The set has no 16 px drawing of share, terminal and panel bottom. At 16 px, share uses `share_16_regular`, terminal uses `window_dev_tools_16_regular` and panel bottom uses `layout_row_two_16_regular`. At 20 px, they use `share_ios_20_regular`, `window_console_20_regular` and `panel_bottom_20_regular`.

| Group | Icon: package name |
|---|---|
| Navigation and app | sidebar left: `panel_left` · back: `chevron_left` · forward: `chevron_right` · chat search: `chat_bubbles_question` · code: `code` · share: `share_ios` · list: `text_bullet_list_ltr` · palette: `color` · bot: `bot` · capabilities: `shapes` · message: `chat` · artifacts: `document_copy` · scheduled job: `clock_alarm` · search: the row name · pin: `pin` · filter: `filter` · home: `home` · add: `add` · cloud download: `cloud_arrow_down` · more: `more_horizontal` · plug: `plug_connected` · open menu: `chevron_down` · microphone: `mic` · send: `arrow_up` · settings: `settings` · layout: `board` · chats: `chat_multiple` · switch: `arrow_swap` · sidebar right: `panel_right` · panel bottom: `panel_bottom` · guide: `book_open` |
| States and feedback | check: `checkmark` · some chosen: `subtract` · close: `dismiss` · warning: `warning` · error: `error_circle` · info: `info` · help: `question_circle` · loading: `spinner_ios` · notification: `alert` |
| Actions | edit: `edit` · delete: `delete` · copy: `copy` · download: `arrow_download` · open outside: `open` · refresh: `arrow_clockwise` · run: `play` · stop: `stop` · undo: `arrow_undo` · link: `link` · show: `eye` · hide: `eye_off` · attach: `attach` · sort: `arrow_sort` · adjust: `options` · light mode: `weather_sunny` · dark mode: `weather_moon` |
| Objects and agents | terminal: `window_console` · file: `document` · folder: `folder` · user: `person` · lock: `lock_closed` · fingerprint: `fingerprint` · calendar: `calendar` · time: `clock` · branch: `branch` · database: `database` · chart: `data_bar_vertical` · sparkle: `sparkle` · tool: `wrench` · menu: `navigation` · globe: `globe` · text: `text_align_left` · parts of a total: `data_pie` · category: `tag` · structure: `organization` · tasks: `checkbox_checked` · history: `history` |
