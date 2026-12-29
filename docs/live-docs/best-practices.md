---
description: "The best practices for live docs: each one with its reason and a check that a build, a test or a person can do."
tags: [guide, live-docs, docs]
timestamp: 2026-12-28T02:04:36Z
---

# Best practices for live docs

Bottom line: take each fact from the code, show it 1 time, and let a check find each fact that is not true. Each practice here has a reason and a check. The checks with an ID such as LD-27 are in [the spec](spec.md#acceptance-checks).

A practice with the mark **[missed]** is one that the first site does not follow in full. It is a lesson from a fault.

## Facts

| # | Practice | Reason | Check |
|---|---|---|---|
| 1 | Make each number, list and table from the code at the build | A number that a person copies is wrong after the next change | LD-25, LD-27, LD-28 |
| 2 | Stop the build when a data file is missing, has an unknown key or has a wrong type | An old or empty table looks true | LD-36 |
| 3 | Test the documents against real answers | A schema can miss an error status that the service gives. The page then hides it | LD-26 |
| 4 | Show each fact 1 time, and link to it from each other place | 2 copies of a fact become different | Search each number of the data files in the text of the parts. A hit is a finding |
| 5 | Say what does not exist, and name what to use instead | The reader stops the search, and does not think that the page forgot it | A person reads the list of the usual ways in: command line, API, MCP server, package |
| 6 | Give each claim its source | A reader who doubts can look | Each answer of a question has a link. A test counts them |
| 7 | Show the commit and the date of the build | The reader sees how fresh the page is | LD-30 |
| 8 | Mark a value of an AI model, and mark test data | The reader must know what a person or code did not prove | A person reads each result part |

## Words

| # | Practice | Reason | Check |
|---|---|---|---|
| 9 | Start each part with the answer | Many readers read only the first lines | A person reads the first sentence of each part |
| 10 | Limit the prose of 1 part to 450 words | A long text hides the table that the reader needs | The build counts the words |
| 11 | Keep the text in Markdown and the data in files | A writer changes the text with no change of the code | No text of a part is in a component file |
| 12 | Write commands that work as they are | A reader copies and does not read. A placeholder then fails | LD-16 |
| 13 | Use 1 name for 1 thing, and the name that the code uses | The search finds it, and the reader does not ask if 2 things are the same | The vocabulary check of the project |
| 14 | Put a warning in a Callout | A warning in a sentence is easy to miss | A search for "do not" outside a Callout |

## Find and move

| # | Practice | Reason | Check |
|---|---|---|---|
| 15 | Give each part, section, question and row an address | A person sends a link to 1 answer, not to a page | LD-21, LD-29 |
| 16 | Keep the address when a title changes | An old link in a chat still works | A test compares the list of the `id` values with the list of the last release |
| 17 | Give the titles and the lists the same numbers | The reader matches a title with its place in the list | LD-8 |
| 18 | Put the search on each page, and find sections, commands, questions and rows. **[missed]** | A reader who comes from a link lands in the middle | LD-11, LD-37 |
| 19 | Link to the page of a document, not to its file in the repository. **[missed]** | The reader keeps the search, the mode and the way back | LD-29 |
| 20 | Show 1 start link for each kind of reader | 3 readers with 3 jobs need 3 different first parts | A person of each kind finds the first answer in 2 presses |
| 21 | Show the full place on a small screen: the current part in view. **[missed]** | A long page has no other sign of the place | LD-6 |

## Parts

| # | Practice | Reason | Check |
|---|---|---|---|
| 22 | Use the kit for each part. Write a rule of your own only as a last step, and send it to the kit | A rule of the site breaks with the next version of the kit | A search for `.ui-` in the styles of the site gives 0 hits |
| 23 | Put a table with the same facts under each drawing and each chart | A drawing with small boxes is hard to press and hard to hear | LD-23, LD-24 |
| 24 | Draw a diagram with the colour variables of the kit | 1 file then works in both modes and in print | A picture in each mode and in print |
| 25 | Show that a row opens, and tell its state in a hidden text. **[missed]** | A row has no role of a button, so a screen reader says nothing about it | LD-2, LD-20 |
| 26 | Give each table and each scroll box its own name. **[missed]** | A list with the name "Table" 18 times helps nobody | LD-18 |
| 27 | Use native HTML elements first | They work with no script and need less code | LD-32 |

## Build and tests

| # | Practice | Reason | Check |
|---|---|---|---|
| 28 | Set a strict CSP from the first day, with no inline script and no inline style | A strict policy is hard to add later | LD-33 |
| 29 | Load nothing from another host | The page is faster, private and works when the other host does not | LD-33 |
| 30 | Colour the code at the build, not in the browser | The page needs less JavaScript | LD-34 |
| 31 | Test the behaviour by role and visible text | A test then stays true when the markup changes | A search for a class name in the browser tests |
| 32 | Take the picture baselines on 1 Linux image | 2 machines draw letters in different ways | The picture test runs in 1 container |
| 33 | Look at a picture of each state. A test is not enough | On the first site, pictures found 3 faults that no test found | The review has a picture of each part, in both modes |
| 34 | Build and test the site when the code changes, not only when the text changes | The facts come from the code | The build of the site runs in the check of each change |
| 35 | Run the highlighter 1 time for each language before the first page | A highlighter with a time limit can leave the first block with no colour and give no error **[source]** | A test finds 2 or more colours in each block with a language |

## Words on the sources

- The practices 3, 25, 33 and 35 come from faults of the first site. Its owner or its tests found them.
- The practices 18, 19, 21, 25 and 26 have faults that a browser showed on 2026-12-28.
- The other practices come from the rules of the first site and from the principles of the kit in [docs/design/principles](../design/principles/README.md).
