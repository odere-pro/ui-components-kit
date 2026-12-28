---
description: "How to use and change the approved terms of the project. The terms are in vocabulary.csv: components, layouts, anatomy, states, agent states, variants, sizes, token roles, behaviours and concepts."
tags: [design]
timestamp: 2026-12-21T00:29:19Z
---

# Vocabulary

Bottom line: use one word for one meaning. The file [vocabulary.csv](vocabulary.csv) holds the approved terms, one row for each term.
Use the term in a spec, a prop, a token path, a Figma file and a guide. The check fails on a "Do not use" word in a line that a change adds, and the finding gives the term to use.

## Use it

| When | What happens |
|---|---|
| You name a thing | Find the term in `vocabulary.csv`. If no term fits, add a row first |
| An agent writes a file | The Claude Code hook stops a `Write`, `Edit` or `MultiEdit` that adds a "Do not use" word. It reads only the lines that the change adds |
| You commit | The pre-commit hook checks the staged lines |
| You push, and CI runs | `make test gates` checks the lines that the branch adds since `main` of the remote |
| You change a CSV file of the vocabulary | Run `make docs vocab-keep`. Then `make check` checks each line of each file, because a new "Do not use" word can be anywhere |
| Each night | `make check-all` checks each line of each file |

A finding has the same form as a finding of `ste_check` for Simplified Technical English (STE): `path:line: DS-4 do-not-use 'word': use 'term' (check)`. Fix your own line with the term. Do not edit other lines to make the check pass.

## Rules

- A component or layout term is one PascalCase word, such as `DataTable`. A Figma file uses the same word.
- A term has one row and one definition. The check fails on a term that is in the file 2 times.
- Most terms come from the refined vocabulary of the import source. The agent components come from rule A-1 of [the agent parts](../design/agent-parts.md).
- The file holds no colour value, font name, size value or scale choice. The owner decides the look.

## Other names in the Storybook sidebar

A user can look for a part by a word that this vocabulary does not permit, such as `Dialog (modal)`. So a sidebar title can show 1 other name in brackets after the term.

- The other name is a word to search for. It is never the name of a part, a prop, a class, a file or a value, and it does not go into a spec or a guide.
- A part with more than 1 kind, such as the Field, can have more than 1 title. Each title shows 1 other name.
- The list `otherNames` of `packages/astro/.storybook/groups.ts` holds each other name in lower case. A test refuses each one that is not in the list.
- The "Do not use" words stay the same, and the check stays the same. It still refuses each such word as a name. It reads a title as 1 whole value, so it does not refuse a title with brackets.

## Proposed terms

A spec can end with the section "Proposed terms" ([the spec index](../../specs/README.md#how-a-spec-is-made)). A proposed term is not an approved term.

- A proposed term waits for the verdict of the owner. It is not in `vocabulary.csv`, and the check does not read it.
- Use a proposed term only in the spec that proposes it, until the owner approves it.
- After the owner approves a term, add its row to `vocabulary.csv` and run `make docs vocab-keep`. Then remove the row from the section "Proposed terms" of each spec.
- If the owner rejects a term, the spec uses an approved term or a plain description.

## The columns

| Column | Content |
|---|---|
| `term` | The approved term |
| `group` | One group of `vocabulary-groups.csv` |
| `definition` | One sentence. It can hold a token path in backticks |
| `do_not_use` | The words not to use for this meaning, with `;` between them. A word with a qualifier in brackets, for example `label (for a table)`, is a note for the reader. The check does not read it |

The file is CSV with a header row. A cell with a comma or a quote is in double quotes. The check fails on an unknown group, an empty definition and a row with another count of cells.

## The groups

The file [vocabulary-groups.csv](vocabulary-groups.csv) lists each group, what it holds and how the check reads its "Do not use" words. A change of the file changes the check.

| Checked as | Where the check reads the word |
|---|---|
| prose | Markdown text outside code spans. Only a word with 2 or more capitals, for example a PascalCase component name |
| name | A whole name: a Markdown code span, a cell of a `Prop` column, a code identifier, an object key, a CSS class name. A member of a platform global (`navigator`, `window`, `document`, `globalThis`, `location`) is a name of the Web platform, so the check does not read it. The same is true for `forcedColors: 'active'`, the browser setting for forced colours |
| value | A whole value: a Markdown code span or a string in code |
| path | Each part of a token path such as `color.page`, and of a custom property such as `--ui-color-page` |

- A name or a value matches when it is equal to the word with no spaces, dashes or underscores.
- A word with a capital matches only with the same capitals. Then a variable in lower case does not match a PascalCase word.
- A word in lower case matches each case.
- A member of a platform object, such as `window`, is a name of the platform. So is the attribute that marks the chosen `option` of a native `select`. The check does not read them.
- React has no `<style>` block, so a `.tsx` file sets the line of an SVG shape in a style object. The check passes the CSS name of its colour and of its width there, but only with a CSS value: a `var()`, `none`, `currentColor` or a number. A prop with one of these names still fails.
- In CSS the check reads only custom properties and class names, because the property names belong to CSS.

## What the check reads

1. The check reads the folders of the list `SCOPE` in `scripts/vocab-check.mjs`. The scripts of the repo and the `CHANGELOG.md` files of the packages are not in the scope. The release writes a changelog from the changesets.
2. It finds the merge base of `HEAD` and `origin/main`, or `main` if `origin/main` is missing. `VOCAB_BASE=<ref>` sets another base. `TURBO_SCM_BASE` wins over it in `make`, and the `pre-push` hook sets `TURBO_SCM_BASE`.
3. It reads the added lines of each changed file, and each line of an untracked file.
4. If no merge base exists, it reads each line of each file and says why.

## Work with the STE skill

The STE skill of `house-rules` checks the sentences. This vocabulary checks the names of the design system. The 2 do not check the same thing.

| Tool | What it checks | Words it uses |
|---|---|---|
| STE skill and `ste_check` | Sentence length, voice, modal verbs, abbreviations, general "Do not use" words | The STE vocabularies 1 to 8 |
| `make docs vocab` | Names, values and token paths of the design system in added lines | `vocabulary.csv` |

- `vocabulary.csv` is the project glossary of the STE skill. In its step "Resolve the terms", the project glossary wins over the STE vocabularies.
- `devkit.toml` lists each term under `[lints] ste_keep`. Then `ste_check` does not flag an approved term, such as `Link`, which an STE vocabulary lists as a "Do not use" word.
- `make docs vocab-keep` writes that list. `make docs vocab` fails when the list differs from the terms.
