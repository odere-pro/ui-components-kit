---
description: "Interaction and motion principles for the design library: response times, progress, duration, easing and reduced motion, each with a source."
tags: [principles, interaction, motion]
timestamp: 2026-12-20T21:50:00Z
---

# Interaction and motion

Bottom line: respond within 0.1 s and match the progress indicator to the wait. Use short motion only for feedback, a change of state or orientation. Reduced motion removes the movement.

| Principle | Source | Example in a component |
|---|---|---|
| A response under 0.1 s feels instant. Under 1 s keeps the flow. After 10 s the user loses attention. | [NN/g: Response times](https://www.nngroup.com/articles/response-times-3-important-limits/) | `Button` reacts within 100 ms. A long job moves to a `Progress` view that the user can leave. |
| Match the indicator to the wait: none under 1 s, a loop for 2 to 10 s, a percent and a cancel action after 10 s. | [NN/g: Progress indicators](https://www.nngroup.com/articles/progress-indicators/) | `Spinner` shows after about 1 s. `ProgressBar` shows the step count ("3 of 50") and a Cancel button. |
| Use a skeleton for a full page load under 10 s. Use a spinner for one module. | [NN/g: Skeleton screens](https://www.nngroup.com/articles/skeleton-screens/) | `Skeleton` follows the layout of `Table` and `Card`. Its shimmer stops when reduced motion is on. |
| Keep motion short: about 100 ms for small feedback and 200 to 300 ms for large changes. An exit is a little shorter than an entry. | [NN/g: Animation duration](https://www.nngroup.com/articles/animation-duration/) | The motion of M-3: 150 ms for a hover and 200 ms for new content. A menu takes 450 ms to show its overshoot, and it closes at once. |
| Ease out when an item enters and ease in when it leaves. Do not move an object at a linear speed. | [NN/g: Animation duration and easing](https://www.nngroup.com/articles/animation-duration/) | The easing tokens `--ui-easing-enter` and `--ui-easing-menu` (M-3). The light band of the working text and the turn of the agent glow are linear (M-3, A-4). |
| Use motion only for feedback, a change of state or orientation. Never use motion as decoration. | [NN/g: The role of animation](https://www.nngroup.com/articles/animation-purpose-ux/) | `Accordion` animates its height to show where the content went. |
| Follow the reduced-motion setting of the system. Replace the movement with a fade or with no change. | [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | When reduced motion is on, the transitions and the animations stop (M-5). |
| Content that moves or updates by itself needs a pause control. Nothing flashes more than 3 times in 1 s. | [WCAG 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [WCAG 2.3.1 Three Flashes](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | An auto-scrolling log has a Pause button. A text cursor that streams blinks slower than 3 Hz or does not blink. |
