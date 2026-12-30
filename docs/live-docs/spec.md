---
description: "The spec of a live docs site: its readers, its parts and their behaviour, the widths, the keyboard, the content rules, the data of a project and the acceptance checks."
tags: [spec, live-docs, docs]
timestamp: 2026-12-28T02:03:41Z
---

# Spec: a live docs site

Bottom line: a live docs site is a static site that a build makes from the code and the documents of one project. This spec says what a reader sees and does, what the project supplies, and which checks accept the result. A builder can make the site from this file, the npm packages and the skill, with no look at an earlier site.

## How to read this spec

- "The first site" is the site that this spec describes in general words. The examples here use a project that does not exist: "Store orders", a service with a command line and an API.
- A fact with no mark comes from the page: a person or a browser sees it.
- A fact with the mark **[source]** comes from the code of the first site. The page alone does not show it. A second site can do it in another way if the acceptance checks pass.
- A value with the mark **[proposal]** is not on the first site, or the first site does it wrong. [Faults not to copy](#faults-not-to-copy) gives the reason.
- Each part has an ID, such as P-3. [coverage.md](coverage.md) gives the component for each ID. An acceptance check has an ID such as LD-7.
- The browser measures are of 2026-12-28, in Chromium, at a width of 1440, 1280, 800 and 375 CSS px.

## Purpose and readers

The site answers the questions of a reader who has not seen the project. It stays true, because the build takes each fact from the project.

| Reader | First question | Where the answer is |
|---|---|---|
| Decides about the project | What does it do, and does it work? | Part "Idea" |
| Runs or tests it | Which commands do I type? | Part "How it works" |
| Changes it | How is it built, and why? | Part "Architecture" |
| Calls it from other code | Which commands and endpoints exist? | Part "Documentation" |
| Doubts a claim | What does the data say? | Parts "Documentation" and "FAQ" |

The site does not replace the documents of the project. It shows them, and it links to them.

## Pages

| Page | Count | What it holds |
|---|---|---|
| Home page | 1 | The landing area and all parts, one after the other |
| Document page | 1 for each document of the project | The text of 1 document, with the list of all documents |

All parts are on the home page, also in a project with many parts. No part has a page of its own. The home page of the first site is 50,942 px high at a width of 1440. So the reader needs the part list, the section list and the search.

### The thread

The home page tells 1 thread, and its order never changes. After the landing area, each step is 1 part.

| Step | Part | What it holds | Needed |
|---|---|---|---|
| 1 | Idea | The problem, what the project does, what it does not do, and the results | Yes |
| 2 | How it works | What happens in 1 run, with the commands to install, run and test it | Yes |
| 3 | Architecture | The diagrams, the measured times and the main decisions | Yes |
| 4 | Documentation | The commands, the API, the data table and the list of all documents | Yes |
| 5 | FAQ | The questions with their answers | No |

- The title of a part starts with the name of its step. It can say more, such as "Idea and results".
- A project can add parts of its own after the thread, such as "Privacy". They take the next numbers.
- A project with no questions has no part "FAQ". The numbers have no gap.

## Page anatomy

The home page has 3 columns on a wide screen: a left side column, the main column and a right side column. The order here is the order in the document, so it is also the order of the Tab key.

| ID | Part | Place | What the reader sees |
|---|---|---|---|
| P-1 | Skip link | Before all other parts | A link to the main text. It shows only with the keyboard focus |
| P-2 | Site label | Top of the left column | The name of the project, as a link to the top, and 1 line about its state, such as "Prototype. Test data only." |
| P-3 | Search button | Left column | The word "Search" and the keys of the shortcut |
| P-4 | Part list | Left column | A numbered list of the parts, each with its reading time in minutes. The current part has a mark |
| P-5 | Reading progress | Bottom of the left column | A dotted bar and the text "Part 1 of 5". It is a part of the foot of the column |
| P-6 | Outside links and mode button | Bottom of the left column | The links that the owner of the project chose, and a button with only an icon for the dark mode |
| P-7 | Column controls | Top corner of each side column, and its inner edge | A button that closes the column, and an edge that changes its width |
| P-8 | Landing area | Start of the main column | The name of the project as the `h1`, a lead of 1 sentence, and a mesh behind them |
| P-9 | Start cards | In the landing area | 3 cards, 1 for each kind of reader: the role, 1 sentence and 2 or 3 links |
| P-10 | Part head | Start of a part | The number and the title, such as "2. How it works" |
| P-11 | Part menu | Under the part head, only on a small screen | "On this page": a closed list of the sections of this part |
| P-12 | Section head | Start of a section | The number and the title, such as "2.3 Run the tests", and a `#` link |
| P-13 | Result tiles | Part "Idea" | A name, a value, its goal and a verdict such as "Goal met" |
| P-14 | Text and Callout | Each part | Paragraphs, lists, links, and a Callout for a warning |
| P-15 | Code block | Each part | The code with colours, its language and a copy button |
| P-16 | Inline command | In a sentence or a list | A command that a press copies |
| P-17 | Table | Each part | A caption, a head row and rows |
| P-18 | Filtered table | Part "Documentation" | A row of chips with 1 pressed chip, a count and the rows. A row about a command has the command in its first cell, as an inline command (P-16) |
| P-19 | Row detail | Under a row of a filtered table | The note of 1 row, with the ID of the row as its title |
| P-20 | Diagram | Part "Architecture" | A drawing with text, a caption, and the button "Open large" |
| P-21 | Diagram key | Under a diagram | A table that links each box of the drawing to its section |
| P-22 | Chart | Part "Architecture" | Measured values against a target, with a table of the same numbers |
| P-23 | API reference | Part "Documentation" | The endpoints, 1 call with its answer, and the status codes |
| P-24 | Question list | Part "FAQ" | Chips for the kinds of reader, then questions with an ID, an answer and its source |
| P-25 | Part end | End of each part | A link to the source of the part. No link to the part before or after |
| P-26 | Page foot | End of the main column | The name of the site, "Built from commit 1a2b3c4 of 2026-01-15", and a link to the top |
| P-27 | Section list | Right column | The heading "In this part" and the sections of the current part, with their numbers |
| P-28 | Search window | Over the page | A field, chips for the kinds of result, the results in groups, and a count |
| P-29 | Document page | A page of its own | The list of all documents, a description, the title and the text |

## Behaviour of each part

### Move through the page

- **Skip link (P-1):** Enter moves the focus to the main column. The next Tab goes to the first control there.
- **Part list (P-4):** a press goes to the part and changes the address. The mark follows the reader while the page scrolls. Each item is on 1 line. A longer item ends with "…" and has its full text in `title`.
- **Part list (P-4) on a small screen:** a list in the top bar always shows its current item. **[proposal]**
- **Reading progress (P-5):** the bar and its text change while the page scrolls. While the landing area shows, no part is current and the text is "Start". **[proposal]**
- **Section list (P-27):** it shows the sections of the current part only. The current section has a line at its start and `aria-current`.
- **Part menu (P-11):** a press on "On this page" opens the list in its place. It works with no script.
- **Section head (P-12):** the `#` link shows on hover and on focus. On a touch screen it always shows. A press puts the address of the section in the address bar.
- **Part end (P-25):** the link to the source opens a new tab, and its name says so. The reader goes to another part with a scroll, the part list or the search.
- **Foot of the left column (P-5, P-6):** the progress, the outside links and the mode button stay at the bottom of the window while the page scrolls. The list above them scrolls if the window is too low.
- A link that moves inside the page puts the focus on the target. The target then shows its focus ring on its title, not around the full part.

### Search (P-3, P-28)

1. Command+K on a Mac and Control+K elsewhere open the window. The button opens it too.
2. The focus is in the field. With an empty field, the window shows the parts and the sections.
3. While the reader types, the results change. The first result has the mark.
4. The arrow keys move the mark. Enter goes to the result and closes the window.
5. Escape closes the window. The focus goes back to the control that opened it.

- Each result has an icon for its kind, its title and its place, such as "How it works".
- 1 chip for each kind limits the results. 1 chip is pressed at a time.
- The status text gives the count, such as "8 of 168 results". A screen reader hears it.
- With no result, the window says so and names the kinds of text to try, such as a section or a command.
- If a filter hides the row of a result, the filter goes back to "All" and the row shows.
- The search works while the left column is closed. The button then shows in the main column.
- The key `/` also opens the window on the first site. It does nothing in a text field. Web Content Accessibility Guidelines (WCAG) 2.1.4 asks for a way to turn such a key off, so `/` is an option and not a requirement.
- The index is a file of the site. No request goes to another host. **[source]**

### Side columns (P-7)

- The button closes and opens its column. `aria-expanded` gives the state. The main column takes the free width.
- The edge is a separator with a value. The arrow keys, a drag and a press change the width.
- After a press or a drag, the edge has no focus ring. After a key, it has one.
- A reload and another page keep the width and the closed state. The page restores both before the first paint, so nothing moves. **[source]**
- The site label (P-2) shows in a bar of the main column while the left column is closed.

### Copy (P-15, P-16)

- A press copies the text of the block or of the command, and nothing else.
- The button says "Copied" for 2 s, then its first label comes back. A screen reader hears the result.
- If the browser refuses, the button says "Select the text".
- The name of each copy button says what it copies, such as "Copy make test". Buttons with different texts have different names.
- A copied command works as it is. It has no part that the reader must replace.

### Tables (P-17 to P-19, P-21)

- Each table has a caption or a name. 2 tables on a page never have the same name. **[proposal]**
- Each head cell is on 1 line. The cells of a row align on their first line of text.
- A table that is wider than its column scrolls in its own box. The box takes the focus and has a name.
- A press on a chip shows only the rows with that value. The status text gives the count and the caption.
- The table of the commands has groups. A chip for each group shows its name and its count.
- **Row detail (P-19):** a press on the row opens its note directly under the row. A second press closes it. A press on a link or a button in the row does only the action of that part.
- A press on the command in the first cell copies it, and the note stays as it is. The table has no column with copy buttons.
- The row takes the focus, and Enter and Space do the same as a press. A chevron in the first cell shows that the row opens. **[proposal]**
- A hidden text in the first cell tells a screen reader the state, such as "Details closed". **[proposal]**
- 1 note is open at a time. Its close button, Escape in the note and a filter that hides the row close it. After the close button and Escape, the focus goes back to the row.
- The address of a row, such as `#case-10`, opens its note.

### Diagrams and charts (P-20 to P-22)

- "Open large" opens the drawing in a window of the full screen. The focus is on "Close". Escape and "Close" put the focus back on "Open large".
- On a narrow screen, the drawing keeps a readable width and scrolls in its own box.
- The drawing has a text alternative. The diagram key (P-21) gives the links, so nobody must press a small box.
- The drawing uses the colours of the mode. It is readable in the dark and in the light mode.
- A chart of 12 bars or less prints the value of each bar. Each chart prints the value of its target. A table near it has the same numbers.

### Reference (P-23)

- 1 table has the endpoints: the method, the path, what it does and its status codes. The build reads them from the schema of the API. **[source]**
- 1 example shows a call and its real answer. A test sends the call and compares the answer. **[source]**
- 1 table has the status codes and what the caller does for each one.
- The part names each usual way in that does not exist. Example: a project with no Model Context Protocol (MCP) server says so, and names the command line and the API.

### Questions (P-24)

- Each question is a heading with an ID, such as "Q-12", so a reader can link to it.
- Each answer ends with its source: a link to the document or the section that proves it.
- The chips show the questions of 1 kind of reader. The first chip shows all.

### Mode (P-6)

- The page follows the setting of the system until the reader presses the button.
- The button shows only an icon: a sun in the dark mode and a moon in the light mode. The icon shows the mode that a press gives.
- The button is a toggle with 1 hidden name, "Dark mode", and `aria-pressed`. **[proposal]**
- The choice stays after a reload and on each page. The page never shows the other mode first.

### Document page (P-29)

- The list of the documents has groups. Each item is on 1 line, and the current document has a mark.
- The page has the same search, mode button, page foot and link to the home page as the home page. **[proposal]**
- A document with 3 or more sections has a section list. **[proposal]**
- On a phone, the list of the documents is behind a button. **[proposal]**
- A link from the home page to a document goes to its document page, not to the repository. **[proposal]**

## States

| State | What the reader sees |
|---|---|
| No script | All text, tables, diagrams and links. The controls that need a script do not show. **[proposal]** |
| Script starts | The controls show. Nothing moves |
| Landing area in view | No current part |
| Search with no result | A text that says what to search for |
| Copy refused | "Select the text" |
| Column closed | The site label and the search button in the main column |
| Reduced motion | No smooth scroll and no transition |
| Reduced transparency | The top bar is solid |
| Forced colours | Each current, pressed and open state still shows |
| Print | Light colours. No side column, no part menu, no part end, no control. Each diagram fits the page |
| Missing or wrong data | No page: the build stops and names the file |

The print facts come from the print styles of the first site and from a stored picture. **[source]**

## Widths

| Width of the window | Layout |
|---|---|
| 1280 px or more | 3 columns. The left column is 277 px and the right column 307 px at the start |
| 800 px | 1 column with a top bar. The right column goes away. Each part has the part menu (P-11) |
| 375 px | As 800 px. The keys in the search button do not show |

- The steps between the layouts are those of the Frame of the kit: 1266 px and 880 px of the container.
- The page never scrolls to the side, at each width from 320 px. Only a table, a code block and a drawing scroll in their own box.
- On a phone, the top bar is 120 px high or less. That is 15% of a window of 812 px. **[proposal]** The first site has 178 px.
- On a phone, the top bar is glass: it blurs the page behind it. It is solid while a part of it has the keyboard focus or an open list.
- A line of text takes the full column, as a table does. At 1440 px that is 734 px on the first site, and up to 180 characters on a larger screen. A page of long text can set the limit of 672 px.
- Code and small text have 13 px, the small step of the kit.

## Keyboard

| Key | Where | What it does |
|---|---|---|
| Tab | Page | Skip link, left column, main column, right column |
| Command+K or Control+K | Page | Opens the search |
| Arrow keys | Search field | Move the mark in the results |
| Arrow keys, Home, End | Edge of a column | Change the width |
| Arrow keys | Scroll box | Scroll the table or the drawing |
| Enter, Space | Button, chip, row with a note, part menu | The action of the control |
| Escape | Search window, large drawing, row detail | Closes it and gives the focus back |

Each control has a visible focus ring. No part of the page takes the focus without a name.

## Content rules

| ID | Rule |
|---|---|
| R-1 | Take each fact from the code, a run or 1 document. The page holds no number of its own |
| R-2 | Show each diagram, table and fact 1 time. Link to it from each other place |
| R-3 | Say what does not exist, and name what to use instead |
| R-4 | Give each claim its source: a link, a commit or a command that proves it |
| R-5 | Write the words of the text in Markdown, and keep the data in files that the build makes |
| R-6 | Keep the prose of 1 part to 450 words or less. Put the rest in a table, a diagram or a document page |
| R-7 | Put a warning in a Callout, not in a sentence |
| R-8 | Mark each value of an artificial intelligence (AI) model as such |
| R-9 | Show no personal data. Say on each page which data is test data |
| R-10 | Give each page 1 `h1`. Headings go down with no gap |

[best-practices.md](best-practices.md) gives the reason and the check for each practice. The word limit of R-6 is a check of the build. **[source]**

## Data that a project supplies

The build reads files from 1 folder. A command of the project writes each file, except the text. The names here are examples.

| ID | File | What it holds | Who makes it | Needed |
|---|---|---|---|---|
| D-1 | `site.json` | The name, the state line, the description, the outside links, the address of the repository | A person | Yes |
| D-2 | `parts/*.md` | The text of each part, with its order, title and sections | A person | Yes |
| D-3 | `results.json` | Each result: name, value, goal, verdict and source | The evaluation run | Yes |
| D-4 | `commands.json` | Each command: name, group, what it does | The task runner of the project | Yes |
| D-5 | `cli.json` | Each option of the command line | The parser of the command line | If a command line exists |
| D-6 | `openapi.json` | The endpoints, the types and the status codes | The API code | If an API exists |
| D-7 | `examples.json` | A call and its real answer | A test run | If an API or a command line exists |
| D-8 | `questions.json` | ID, question, answer, kinds of reader, source | A person | No |
| D-9 | `cases.json` | The rows of the data table, and the note of each row | The evaluation run | No |
| D-10 | `latency.json` | Each step: name, measured value, target and unit | A measure run | No |
| D-11 | `diagrams/*.svg` | The drawings, with a text alternative | A person or a tool | No |
| D-12 | `docs/**/*.md` | The documents of the project, each with a title and a description | A person | Yes |
| D-13 | Commit and date | The stamp of the page foot | Git, at the build | Yes |

- Each file has a strict schema. A missing file, an unknown key or a wrong type stops the build. **[source]**
- A text file names a data part with 1 line, such as `{{commands}}`. An unknown name stops the build. **[source]**
- A file that the project does not have gives no empty part. The part leaves the page, and R-3 decides if a sentence says so.

## Limits of the build

- The result is static files. It needs no server and works in a sub-folder of a host.
- The page loads nothing from another host: no font, no script, no picture and no measure of use.
- The Content Security Policy (CSP) permits only files of the site, with no inline script and no inline style. The first site sets it in a `meta` element.
- The compressed JavaScript of a page is 30 kilobytes (KB) or less. **[source]**
- Raw HTML in a Markdown file does not reach the page. **[source]**
- Each page has a title, a description and the tags for a shared link.

## Acceptance checks

A test can run each check on the built site. "Each page" means the home page and each document page. "Each width" means 1440, 1280, 800, 375 and 320 px.

| ID | The check passes when | Parts |
|---|---|---|
| LD-1 | Each page has 1 `h1`, 1 `main`, a title, a description and no `id` 2 times | All |
| LD-2 | axe reports no serious and no critical fault on each page, in both modes | All |
| LD-3 | At each width, `scrollWidth` of the document is not more than `clientWidth` | All |
| LD-4 | The first Tab shows the skip link. Enter moves the focus to `main` | P-1 |
| LD-5 | After a scroll to each part, the part list has 1 item with `aria-current`, and it is that part. At 1440 px, the progress and the mode button are then in view, below the list | P-4, P-5, P-6 |
| LD-6 | At 375 px, a part list in the top bar shows its current item. A list in the flow of the page passes | P-4 |
| LD-7 | At the top of the page, no part is current and the progress text names no part | P-5, P-8 |
| LD-8 | The parts have the names and the order of [the thread](#the-thread), with numbers that have no gap. The section list holds the sections of the current part, with the numbers of the titles | P-10, P-12, P-27 |
| LD-9 | At 800 px, the right column is hidden and the part menu of each part has each section | P-11 |
| LD-10 | Command+K or Control+K and the button open the search. Escape closes it and gives the focus back | P-3, P-28 |
| LD-11 | A search for a title of each part, a command and a question ID each gives that item first | P-28 |
| LD-12 | With the left column closed, the search opens with the shortcut and with a visible button | P-7, P-28 |
| LD-13 | A search result for a hidden row shows the row | P-18, P-28 |
| LD-14 | A closed column and a changed width stay after a reload, and no layout shift occurs | P-7 |
| LD-15 | Each copy button copies exactly the text of its block, and 2 buttons with different texts have different names | P-15, P-16 |
| LD-16 | No copied command holds `<`, `>` or "…" as a part to replace | P-15, P-16 |
| LD-17 | With the clipboard refused, the button says so | P-15, P-16 |
| LD-18 | Each table and each scroll box has a name, and no 2 names on a page are equal | P-17 |
| LD-19 | Each chip shows the rows of its value only, and the count is the number of visible rows | P-18, P-24 |
| LD-20 | A press, Enter and Space on a row open its note, and close it again. Escape in the note and the close button close it, and the focus goes back to the row. A filter that hides the row closes it. A press on a command in the row does not open the note | P-19 |
| LD-21 | The page with `#<row id>` opens the note of that row | P-19 |
| LD-22 | The large drawing opens, closes with Escape and gives the focus back. No `id` is on the page 2 times | P-20 |
| LD-23 | Each link of the diagram key goes to an existing section | P-21 |
| LD-24 | Each number of a chart is in its table | P-22 |
| LD-25 | The endpoint table has each path of the API schema and no other path | P-23 |
| LD-26 | Each documented call, sent to a real service, gives the documented status code and a body that fits the schema | P-23 |
| LD-27 | Each command of the project is in the command table, as an inline command in the first cell, and each command on a page exists | P-15, P-16, P-18 |
| LD-28 | Each number of the result tiles is equal to the value in its data file | P-13 |
| LD-29 | Each internal link and each `#` target exists. Each link to a document goes to its document page. No part end links to another part | All |
| LD-30 | The commit in the page foot is the commit of the build | P-26 |
| LD-31 | The mode of the reader stays after a reload and on another page, and the other mode never shows first. The mode button shows an icon and no text, and it has a name | P-6 |
| LD-32 | With no script, each text, table and drawing shows, and no dead control shows | All |
| LD-33 | The page asks no other host for a file. The console has no error and no CSP report | All |
| LD-34 | The compressed JavaScript of a page is 30 KB or less | All |
| LD-35 | In print, no control and no side column shows, and no drawing is cut | All |
| LD-36 | A missing data file, an unknown key and an unknown data name each stop the build with the name of the file | Data |
| LD-37 | Each document page has the search, the mode button, the page foot and a link to the home page | P-29 |
| LD-38 | At 375 px, the top bar is 120 px high or less | P-2 to P-6 |
| LD-39 | Each control is 24 by 24 px or more, or has the space of WCAG 2.5.8 around it | All |
| LD-40 | A test finds no personal data and no secret in the data files and the pages | Data |

A picture test adds what no rule finds: 1 picture of each part, in each mode, at 1440 and 375 px.

## Faults not to copy

The first site has these faults. A builder who copies the site copies them too, so the spec asks for something else.

| # | What the first site does | What this spec asks |
|---|---|---|
| 1 | A document page has no search, no mode button, no link home and no section list | LD-37 |
| 2 | The home page links to 0 of its own document pages. The links go to the repository | LD-29 |
| 3 | The open row detail does not close with a key while the focus is on the row | Enter and Space close it, LD-20 |
| 4 | A table row takes the focus, but it has no role and no name for its action | A chevron and a hidden text with the state, P-19 |
| 5 | The page has 7 `h1` elements | LD-1 |
| 6 | "Part 1 of 6" shows while the landing area is in view | LD-7 |
| 7 | At 375 px, the current part is out of view in the part list | LD-6 |
| 8 | At 375 px, the top bar is 178 px high, 22% of a window of 812 px | LD-38 |
| 9 | 18 of 24 scroll boxes have the same name, "Table" | LD-18 |

## Answers of the owner

The answers 1 and 3 are of 2026-12-28. On 2026-12-29, the owner chose the behaviour of version 1.0.0 of the kit for the answers 2 and 5 to 8. The answers 4 and 9 to 12 are of 2026-12-30.

| # | Question | Answer |
|---|---|---|
| 1 | Can the landing area have a tall mesh? Rule S-2 of the kit permits a mesh on an app screen only | Yes, as 1 exception for the first area of a docs site |
| 2 | Which markup opens a row? | A press on the row. The row takes the focus, and a hidden text gives its state |
| 3 | Does `/` open the search? | Only as an option, and it is off by default |
| 4 | Is 1 long home page right for a second project? | Yes, always. All parts are on 1 page, with no link to the part before or after |
| 5 | How wide is a line of text? | The full column. The limit of 672 px is an option of a page |
| 6 | Can the top bar on a phone be glass? | Yes, as 1 exception to rule S-3. The bar is 120 px high or less |
| 7 | Is 14 px the smallest text? | No. 13 px stays |
| 8 | When does each bar of a chart show its number? | Always. With more than 12 bars, only the marked bar has its number |
| 9 | What is the order of the parts? | Landing area, idea, how it works, architecture, documentation, then an optional FAQ |
| 10 | Where is the command of a row? | In the first cell, as an inline command. A press on the rest of the row opens the note |
| 11 | Where are the outside links and the mode button? | Always at the bottom of the left column. The owner of the project chooses the links |
| 12 | What does the mode button show? | Only an icon |

These answers replace the other answers that the owner gave to the same questions before.
