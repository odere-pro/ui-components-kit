---
description: "Interaction and motion principles with a source and a check: response times, progress, duration, easing, reduced motion and flashing."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Interaction and motion

Bottom line: respond within 0.1 s and match the progress indicator to the wait. Use short motion only for feedback, a change of state or orientation. Reduced motion removes the movement.

| ID | Principle | Source | How to check |
|---|---|---|---|
| MOT-01 | A response under 0.1 s feels instant. Under 1 s keeps the flow. After 10 s the user loses attention. | [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/) | Press each button on a slow connection. A pressed or busy state shows within 0.1 s. The user can leave a job of more than 10 s and come back. |
| MOT-02 | Match the indicator to the wait: none under 1 s, a loop for 2 to 10 s, a percent and a cancel action after 10 s. | [NN/g: Progress indicators](https://www.nngroup.com/articles/progress-indicators/) | Write the expected wait next to each load. A job of more than 10 s shows how much is done, such as "3 of 50", and has Cancel. |
| MOT-03 | Use a skeleton for a full page load under 10 s. Use a spinner for one module. | [NN/g: Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/) | The skeleton has the layout of the real page, so nothing moves when the content arrives. |
| MOT-04 | Keep motion short: about 100 ms for small feedback and 200 to 300 ms for large changes. An exit is a little shorter than an entry. | [NN/g: Animation duration](https://www.nngroup.com/articles/animation-duration/) | Search the styles for each duration. Give a reason for each value above 300 ms. |
| MOT-05 | Ease out when an item enters and ease in when it leaves. Do not move an object at a linear speed. | [NN/g: Animation duration and easing](https://www.nngroup.com/articles/animation-duration/) | Search the styles for `linear` on an item that moves from one place to another. |
| MOT-06 | Use motion only for feedback, a change of state or orientation. Never use motion as decoration. | [NN/g: The role of animation](https://www.nngroup.com/articles/animation-purpose-ux/) | For each motion, say what it tells the user. If it tells nothing, remove it. |
| MOT-07 | Follow the reduced-motion setting of the system. Replace the movement with a fade or with no change. | [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [WCAG 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | Turn the setting on and use the page. Nothing slides, grows or turns, and each change of state is still visible. |
| MOT-08 | Content that moves or updates by itself needs a pause control. Nothing flashes more than 3 times in 1 s. | [WCAG 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [WCAG 2.3.1 Three Flashes](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | A carousel, a live log or a ticker has a Pause button. |
