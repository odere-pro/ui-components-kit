---
name: ds-test
description: "Add or change a test of an Astro or a Svelte component of the design library: a story with a play test in Storybook, a render test, a real page test or a baseline image. Use when asked to write, add or fix a test or a story, to cover a state such as hover, or when a fault passed the tests. To only run the checks, use ds-verify."
---

# ds-test

Bottom line: pick the cheapest layer that can see the fault, write the test, then see it fail with the fault in the code. `docs/guides/test-a-component.md` holds the layers and the rules. Read it first.

## Steps

1. Write the fault in 1 sentence: what does the user see when it breaks?
2. Pick the layer with the table "Which layer for which fault" of the guide.
3. Read the `AGENTS.md` of the folder of that layer, then 1 test next to yours. Use the helpers that are there.
4. Take the expected value from the spec, the rule or the token.
5. Write the test in each library that has the layer. The Astro and the Svelte library have their own copies of the stories and the render tests. Run only its layer.
6. Put the fault in the source and run the test again. If it passes, the test is wrong or the layer is wrong. Go back to step 2.
7. Take the fault out. Make sure with `git diff` that the source did not change.
8. If the fault passed all tests before, add it to the file `scripts/faults-<layer>.mjs` that holds its layer (`scripts/AGENTS.md` lists them), and run `make test faults FAULTS=<id>`.
9. Run the skill `ds-verify` for the rest of the checks.
10. Report in the shape of [templates/test-report.md](templates/test-report.md).

## Rules

- Hover, held and disabled need a real pointer. Test them in `test/` of the fixture app of the library, not in a story.
- A test that you did not see fail is "not proven". Write that in the report.
- If the new test finds a defect in the component, stop. Report the defect, and do not change the test to pass.
- Do not make a time limit longer, add a retry or skip a test to get a green run.
- Look at each new baseline image before you commit it.

## References and examples

- [references/sources.md](references/sources.md): where the facts about the tests live.
- [templates/test-report.md](templates/test-report.md): the shape of the report.
- [examples/good-test-report.md](examples/good-test-report.md): a hover test with a real pointer, and its proof.
- [examples/bad-test-report.md](examples/bad-test-report.md): a hover test that reads only the text of the rule.
