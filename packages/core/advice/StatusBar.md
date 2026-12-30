---
description: "A quiet row at the bottom of each screen of an app that tells what runs and which part has a fault. Its facts are true on each page, not only for 1 item."
tags: [advice, component]
timestamp: 2026-12-28T23:30:00Z
---

# StatusBar

## Use it when

- The app has 2 to 7 short facts about itself that are true on each page, such as "Sync stopped" or "3 imports run".
- A fact leads to more. Set `href` for a page, or `value` for a Button that opens a log.
- Work goes on, such as an import. Set the `tone` to `working`, and say it in the label.

## Use something else when

- The state is that of 1 agent or 1 task of an agent: use an AgentState.
- The state is that of 1 row or 1 item: use a Badge.
- The message confirms an action: use a Toast.
- The user must act on an error: use an ErrorNote in its place on the page. The StatusBar can show the fault too.
- The share of 1 task that is done is known: use a ProgressBar.
- The figures are the main content of a screen: use StatTiles.
- The row tells the version and the date of a text: use a PageFoot.

## Needs

- For an item with `value`, a listener for `chooseItem` that opens the part of the page and then sets `expanded`.
- A page or a layout that keeps the bar at the bottom of the screen. The bar has no place of its own.

## Accessibility

- `label` names the bar: "State of the app".
- Write the state in words: "Sync stopped", not "Sync" with a red mark.
- `keys` shows a shortcut and names it for a screen reader. It starts nothing: your page listens to the keys.
- A screen reader hears only `announce`. Set it for a change that matters, such as "Import done". The text of an item can change each second with no noise.

## Mistakes

- A fact that is only in the `title`. A finger and a keyboard do not see it. Write it in the label.
- A text of `announce` for each step of a task. The screen reader then never stops. Announce the start and the end.
- The main action of the screen in the bar. Put it in the PageTitle or above the content.
- A new place for an item when the state changes. The library matches an item by its place, so keep the order.
