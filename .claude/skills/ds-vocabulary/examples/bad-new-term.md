---
description: "A bad use of the vocabulary: words that the vocabulary does not allow."
tags: [skills, ds-vocabulary, example]
timestamp: 2026-12-21T12:54:24Z
---

# Bad example: words that the vocabulary does not allow

````markdown
- `kind`: `basic` or `pill`. The default is `basic`.
- The Status component shows the state of a job.
````

Why it is bad:

- `kind`, `basic` and `pill` are "Do not use" words. The terms are `variant`, `plain` and `chip`.
- Status is a "Do not use" word for the component `Badge`.
- The author made up words instead of reading `docs/standard/vocabulary.csv`.
- To pass the check, do not edit other lines. Fix your own lines with the terms.
