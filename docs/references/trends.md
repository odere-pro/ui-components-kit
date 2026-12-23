---
description: "The research record of the web trends of 2025 and 2026 on board R-6: the trends that the library follows and avoids, with a source for each, and the rejected motion options."
tags: [references, trends, motion, research]
timestamp: 2026-12-21T11:20:00Z
---

# Web trends

Bottom line: the owner follows 9 of 12 web trends from board R-6 and chose the motion of the library in round 2. The motion rules are in [../design/component-rules.md](../design/component-rules.md). This file records the trends, their sources and the rejected options.

The verdicts and the words of the owner are in [taste.md](taste.md). The board drew each trend in the palette of the owner. The motion timings come from the style sheets of the Claude app (claude.ai), read on 2026-12-21.

## Trends to follow

| Trend | What the library takes | Source |
|---|---|---|
| Motion driven by scroll | A hairline reading bar, 2 px, that grows with the scroll position | [InfoQ, Dec 2026](https://infoq.com/news/2026/12/firefox-159-scroll-animations) |
| Large editorial type | Display headings far larger than body text, with few words and tight letter spacing | [Webflow, Dec 2025](https://webflow.com/blog/web-design-trends-2026) |
| Bento grids | Tiles of mixed size, each with one fact. The size of a tile shows its priority | [Bubble, Jul 2026](https://bubble.io/blog/web-design-trends/) |
| Human-made imagery | Pictures made by people, toned to ink, with grain. Not the glossy stock look | [Bubble, Jul 2026](https://bubble.io/blog/web-design-trends/) |
| Mesh gradients, grain and the AI glow | Soft colour fields with fine noise, and a glow on AI features | [Bubble, Jul 2026](https://bubble.io/blog/web-design-trends/) |
| Liquid glass | Panels that blur the content behind them, with a bright edge | [Apple, Jun 2025](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/) |
| Dark first | The dark mode as a first-class mode | [Linear changelog, Mar 2026](https://linear.app/changelog/2026-03-12-ui-refresh) |
| Chat next to a work surface | The chat steers, and a second pane holds the work: the document, the diff or the result | [GitHub blog, Sep 2026](https://blog.github.com/ai-and-ml/github-copilot/when-chat-is-the-wrong-ui/) |
| Agent status surfaces | A list of agent sessions with the state in words, the branch and the age | [GitHub changelog, Mar 2026](https://blog.github.com/changelog/2026-03-05-discover-and-manage-agent-activity-with-new-session-filters/) |

Three liked trends go against parts of ink on paper: the AI glow, liquid glass and dark first. Board R-7 decided where each one appears. [direction.md](direction.md) records the answers, and [../design/layout.md](../design/layout.md) gives the rules.

## Trends to avoid

| Trend or option | Why |
|---|---|
| Buttons that shrink when you press them, quiet or with a spring | Owner verdict on T1 |
| View transitions of 0.5 s, where a card title moves into the heading | Owner verdict on T3 |
| Uneven editorial columns: a narrow label column beside a wide text column | Owner verdict on T6 |
| A hover fill that appears at once, 0 ms | Owner verdict on M1 |
| Buttons of a message that stay hidden until hover | Owner verdict on M3 |
| An instant jump to a scroll target | Owner verdict on M8 |
| A log that follows the newest line while text streams in | Owner verdict on M9 |
| A cross-fade between pages | Owner verdict on M10 |
| A page that grows from the card that you pressed | Owner verdict on M11 |
| A scrollbar in ink at 35%, always visible | Owner verdict on S1 |
| A scrollbar that shows only on hover | Owner verdict on S2 |
| 3D scenes, games, maximalism, collage and neo-brutalism | The research dropped them: they go against ma |
| Neumorphism | The research dropped it: its soft shadows have low contrast |
| An explosion of colour | The research dropped it: it is the opposite of one seal |
| Scroll-jacking | The research dropped it: the sources say that it goes out of use |

## Settled with no verdict

- **Reduced motion:** the library respects the system setting. This is an accessibility rule.
- **`corner-shape`:** the continuous corners of [../design/component-rules.md](../design/component-rules.md) use it. A browser without it shows a round corner.
- **New CSS:** anchor positioning, container queries, `:has()` and `light-dark()`. They change the code, not the look.
