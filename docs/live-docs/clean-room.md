---
description: "How to build a live docs site a second time from the spec, the npm packages and the skill alone, and how to compare the result with the spec."
tags: [guide, live-docs, docs]
timestamp: 2026-12-28T02:04:36Z
---

# Build a live docs site in a clean room

Bottom line: 1 side writes the spec, and the other side builds from it and never opens the first site. A check then compares the result with the spec. If the check passes, the kit and the skill are enough to make a live docs site.

## What the method proves

- The method answers 1 question: can a person or an agent make the site again from [spec.md](spec.md), the packages on npm and the skill?
- Each thing that the builder must guess is a gap in the spec, the kit or the skill. The method gives a list of these gaps.
- The method is a test of quality. It is not a legal measure, because 1 owner has all the code.

## Roles

Each role is a different person or a different agent session. The builder never had another role for this site. It is a new agent session with no memory (owner answer, 2026-12-28).

| Role | Job | Can read | Must not read |
|---|---|---|---|
| Spec author | Writes the spec from what a reader sees and does | The first site, its code and the kit | Nothing is closed |
| Gate keeper | Removes project content and code from the spec, and makes the builder folder | The spec and the hand-over files | Nothing is closed |
| Builder | Makes the site from the hand-over files | The hand-over files, the npm packages, the skill, the public guide of Astro | The first site, its code, its tests, its pictures, and the log of a session that read them |
| Checker | Runs the acceptance checks and writes the report | The spec, the built site and the checks | The code of the builder, until the report is ready |
| Owner | Answers the questions and accepts the result | Everything | Nothing is closed |

The author of the first site and each session that read its code are out as a builder.

## Hand-over files

| ID | File | From | To |
|---|---|---|---|
| H-1 | [spec.md](spec.md) with the answers of the owner | Gate keeper | Builder, checker |
| H-2 | [best-practices.md](best-practices.md) | Gate keeper | Builder |
| H-3 | A neutral project with code, documents and tests, such as "Store orders" | Gate keeper | Builder, checker |
| H-4 | The version numbers of the packages and of the plugin | Gate keeper | Builder, checker |
| H-5 | The question log: a question, the answer, and the file that now has the answer | Builder | Gate keeper |
| H-6 | The built site and the command that builds it | Builder | Checker |
| H-7 | The report: each check, its result and its evidence | Checker | Owner |

- H-3 is a project that the builder did not see before. It has each data file of the spec that the test needs, or the code that makes it.
- The coverage table and the plans are not in the hand-over. They name the first site and tell the builder how to solve a problem.

## Steps

### Prepare the spec

1. Write the spec from the page. Mark each fact that only the code shows.
2. Remove each project name, each person, each address and each line of code of the first site.
3. Ask the owner each open question of the spec. Write each answer in the spec.
4. Give the spec to a reader who did not see the site. Correct each place where that reader has a question.
5. Write the commit of the spec in H-4. From here, only the question log changes it.

### Prepare the builder

1. Release the kit with each component that the coverage table asks for.
2. Make an empty folder outside the repositories of the kit and of the first site.
3. Put H-1 to H-4 in the folder. Install the packages from npm, not from a workspace.
4. Start a new agent session in this folder, with only the plugin of the skill.
5. Turn off the memory of the session, because a memory can hold facts of the first site.
6. Deny the paths and the hosts of the first site in the permissions of the session.

### Build

1. Ask the builder to make a live docs site for the project H-3 from the spec.
2. Let the builder write each question in the log H-5 and continue with the other parts.
3. Answer a question only with a change of the spec. Do not answer from the code of the first site.
4. Stop when the builder says that the site is ready, or after the time that the owner gave.

### Compare

1. Build the site with the command of H-6 in a new folder.
2. Run each acceptance check of the spec, LD-1 to LD-40.
3. Open each page at 1440, 1280, 800 and 375 px, in both modes. Take 1 picture of each part.
4. Compare each picture with the part table of the spec, not with a picture of the first site.
5. Search the session log of the builder for the name and the address of the first site. A hit makes the run invalid.
6. Write the report H-7.

## How to judge the result

| Result | Meaning | Next step |
|---|---|---|
| Each check passes, and the question log is empty | The spec, the kit and the skill are enough | The owner accepts the method |
| A check fails, and the spec has the fact | The skill or the builder missed it | Add a step or an eval case to the skill |
| A check fails, and the spec does not have the fact | A gap in the spec | Correct the spec, then start a new builder |
| The builder wrote a component of its own | A gap in the kit | Add the component to the coverage table |
| A picture looks wrong, and each check passes | A check is missing | Add a check to the spec |

- A corrected spec needs a new session. The old session knows the old answers.
- Compare numbers of 2 runs: the checks that pass, the questions and the own components. 1 run is not a result.
- The goal of a run is 40 of 40 checks (owner answer, 2026-12-28). 0 own components and 5 questions or less are a proposal.

## What the builder can copy

- The builder can use the examples of the npm packages. They are a part of the kit.
- The builder can use the pattern of the installed package, because the skill reads it.
- The builder cannot use the pictures of the first site. The spec has no picture for this reason.
