---
description: "The method of a story plan: how to choose the states, the content, the screens, the modes and widths, the order and the checks."
tags: [reference, storybook-kit]
timestamp: 2026-12-23T12:00:00Z
---

# How to choose what a Storybook shows

Bottom line: plan one story for each state that a user can meet, and give each story a reason. This page is a method, not a list of facts about Storybook. The facts are in [sidebar-and-docs.md](sidebar-and-docs.md).

## Find the states

A state is a picture that a user can tell from the other pictures of the component. Go through this list for each component, and write the states that it can reach:

1. The usual state, with the most common props.
2. Each closed value that the `states` command prints.
3. The data: empty, 1 item, a usual count, the maximum, and too many.
4. The text: short, long, 1 word that does not break, and a language with longer words.
5. The time: before the data, during the load, after it, and after a failure.
6. The user: focus, open, selected, pressed, disabled, read only and invalid.
7. The user with no right to act, if the product has such a user.

Then make the list shorter:

1. Remove a state that the code cannot reach. Say which line of code stops it.
2. Join 2 values that give the same picture. Name the value that the story shows.
3. Do not multiply the props. Plan a combination only if its picture has a fault that no single value shows, such as a long text in the smallest size.
4. Leave hover and focus rings to a check, unless the design gives them their own picture.

A story that shows all sizes in a row has several states. When one of them breaks, the name of the story does not say which one. Plan one story for each size. If designers want to compare the sizes, plan one docs example and say that it is not a state.

## Write the content

1. Take the texts from the product: its translation files, its screens or its tests.
2. Write the exact text in the plan, such as `Delete the invoice`. Do not use filler text, and do not use a name such as `Button text`.
3. Plan one long text for each component that shows text. Use the longest text that the product allows.
4. Use names, dates, amounts and counts that fit together. Fix the date, so that the picture stays the same on each day.
5. Do not use data of a real person.
6. Mark each text that you invent as a proposal.

## Decide on a screen or a flow

Plan a story for a whole screen if one of these is true:

1. The parts affect each other, for example a filter and its empty result.
2. The layout changes with the width, and no single component owns that change.
3. The screen has a state that no component has, for example a failed load of the page.

Plan a story for a flow only if the result needs more than 1 step of the user, such as an error after a submit. Do not plan a screen that repeats the states of its parts.

## Choose the modes and the widths

1. List the modes that users can select, such as a light and a dark theme, and the widths at which the layout changes.
2. Use the project default for each story. Reviewers change the mode in the toolbar.
3. Lock a mode or a width in a story only if that state exists in that mode or width only.
4. Say which stories a visual check must take in each mode. Take the few that use the most colours.

## Decide the names and the order

1. Give a story the name of its state, such as `Loading` or `LongText`. Do not use a name such as `Test2`, and do not repeat the component name.
2. Put the usual state first, then the variants, the states of the user and the data, and last the edge cases.
3. Group the components by the word that a reader looks for. Keep the groups of the project if it has them.
4. Use at most 3 levels. A group with 1 component is not a group.

## Write the docs page

1. The first sentence says what the component is for.
2. The second sentence says when to use a different component, and which one.
3. Each story gets 1 sentence that says when to use that state.
4. Leave out what the props table already says.

## Say what a reviewer sees in 1 look

Write for each story 1 visible fact that is true or false, such as "the label is on 1 line and ends with three dots". "It looks correct" is not such a fact. Then say who checks it: an assertion, the accessibility check, a visual check or a person. If you cannot write the fact, the story shows no state, so remove it.
