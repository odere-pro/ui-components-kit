# The design system guide

Bottom line: the guide is a picture of `docs/design/`. After each rule change, change the part of the guide that shows the rule, so that the guide and the files agree.

## Facts

| Fact | Value |
|---|---|
| Where | A private artifact of the owner. `docs/design/README.md` links it |
| Kind | A design canvas made from a type. Its page file is `project/Main.dc.html` |
| Order | The 8 sections of `docs/design/README.md` |
| Source of truth | The files. If the guide and a file disagree, change the guide |

## Steps

1. Read the live version of the guide with the artifact tools. Note its version.
2. List its files. Change only the part of the section that shows the rule.
3. Show the rule in dark mode and in light mode, as the other parts do.
4. Update the artifact with the live version as the base. Change only the changed files.
5. Open the guide and look at the changed section in both modes. Nothing must be cut or overlap.
6. Give the owner the new version and the name of the section.

## Rules

- Use the words of the rule. Do not add a value that the files do not have.
- Do not show the history of a rule: no board names, no dates.
- Keep a generator of the guide outside the repo. Do not link it from a tracked file.
