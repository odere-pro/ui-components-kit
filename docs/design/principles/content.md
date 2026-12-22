---
description: "Content design principles for the design library: plain words, front-loaded labels, button labels and error messages, each with a source."
tags: [principles, content, writing]
timestamp: 2026-12-20T21:50:00Z
---

# Content

Bottom line: use plain words and put the key word first. Label each button with its action. An error message says what to do.

| Principle | Source | Example in a component |
|---|---|---|
| Plain language helps all users, also experts. Complex words do not add trust. | [NN/g: Plain language for experts](https://www.nngroup.com/articles/plain-language-experts/) | The default texts of an error message and of `EmptyState` use short, common words. |
| Use few words and one idea in each sentence. Put the key words first. Fix the UI instead of explaining it. | [GOV.UK Service Manual: Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces) | The help text of `Field` is optional and has one line. |
| Put the meaning in the first 2 words of a label or a link. | [NN/g: First 2 words](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) | `NavItem` and `Breadcrumb` labels start with the noun: "Billing settings", not "Settings for billing". |
| A button label is a verb for its action, in sentence case. | [GOV.UK Design System: Button](https://design-system.service.gov.uk/components/button/), [Microsoft Style Guide: Capitalization](https://learn.microsoft.com/en-us/style-guide/capitalization) | "Delete project", not "OK" or "Submit". |
| Keep the label visible outside the field. Do not use placeholder text as a label. | [NN/g: Placeholders in form fields](https://www.nngroup.com/articles/form-design-placeholders/) | `Field` needs a `label` and has no placeholder. Its help text gives the example. |
| Put an error message next to its cause. Say what is wrong and how to fix it. Do not blame the user, and keep the input. | [NN/g: Error-message guidelines](https://www.nngroup.com/articles/error-message-guidelines/) | The message of a `Field` is below the input, with an icon and text. The value stays. |
| Be specific, and use the same words in the field and in the summary at the top. | [GOV.UK Design System: Error message](https://design-system.service.gov.uk/components/error-message/) | Each item of `ErrorSummary` links to its field and repeats the field message. |
