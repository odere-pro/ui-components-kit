---
description: "How an agent adds to the research record in docs/references: review boards, owner verdicts, sources, rejected options and licences."
tags: [references, agents, research]
timestamp: 2026-12-21T12:21:30Z
---

# docs/references

**Bottom line:** this folder is the research record. It holds what the owner saw, what the owner said and where each idea came from. It holds no rule. The rules are in [../design/](../design/README.md).

## Why

- A rule needs a reason that a reader can find. The record keeps the verdict, the date, the words of the owner and the source.
- A rejected option stays under "Avoid", so nobody shows it to the owner again.
- RL-3 reads [licences.md](licences.md). A third-party asset with no row fails `make redline-licences`.

## How

### Run a review board

1. Collect the candidates with their sources. The agent `ds-researcher` can do this.
2. Draw each candidate in the palette of the library, in light mode and dark mode, on a private artifact.
3. Ask the owner for a verdict on each candidate: like, dislike or want. Do not pick one.
4. Add the verdicts, the date and the words of the owner to [taste.md](taste.md).
5. Add the liked references and their sources to the record file of the category. Put each rejected one under "Avoid".
6. If the verdict sets or changes a rule, follow [../design/AGENTS.md](../design/AGENTS.md).

### Write

- Summarise each source in our own words. Do not repeat the text of a source.
- Keep each screen picture of a third-party web page in `tmp/`. Do not commit it, and do not link it.
- Do not name the import source in any file.
- Do not edit an old verdict. A new verdict goes below it with its own date.
