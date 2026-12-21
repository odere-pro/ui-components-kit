# Drift report: <component or file>

Bottom line: <N> findings, <n> fixed, <n> left, <n> questions to the owner. <One sentence: the main drift, for example "the spacing uses a 4 px base">.

| Mode | Files | Check |
|---|---|---|
| <Audit, Fix or Migrate> | `<path>` | `node scripts/design-check.mjs <path>`: <exit code>, <findings before> to <findings after> |

## Findings

| # | Location | Rule ID | Finding | Fix | Result |
|---|---|---|---|---|---|
| 1 | `<file>:<line>` | <ID> | <what breaks the rule, with the value> | <the step or the role of the rule> | <fixed, left: reason, or question> |

## Manual checklist

| ID | Question | Answer |
|---|---|---|
| <ID> | <question of the checklist> | <yes, or no with the location> |

## Questions to the owner

- <A value or a part that no rule covers, with 2 or 3 options from the rules. Omit the section when there is none>
