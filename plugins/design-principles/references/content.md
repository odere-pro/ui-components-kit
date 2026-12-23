---
description: "Content principles with a source and a check: plain words, front-loaded labels, button labels, field labels and error messages."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Content

Bottom line: use plain words and put the key word first. Label each button with its action. An error message says what to do.

| ID | Principle | Source | How to check |
|---|---|---|---|
| CON-01 | Plain language helps all users, also experts. Complex words do not add trust. | [NN/g: Plain language for experts](https://www.nngroup.com/articles/plain-language-experts/) | Read each text to a person who does not know the product. Replace each word that they ask about. |
| CON-02 | Use few words and one idea in each sentence. Put the key words first. Fix the interface instead of explaining it. | [GOV.UK Service Manual: Writing for user interfaces](https://www.gov.uk/service-manual/design/writing-for-user-interfaces) | Remove each help text one at a time. If the user can still do the task, the text stays out. |
| CON-03 | Put the meaning in the first 2 words of a label or a link. | [NN/g: First 2 words](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/) | Read only the first 2 words of each label. "Billing settings" works, and "Settings for billing" does not. |
| CON-04 | A button label is a verb for its action, in sentence case. | [GOV.UK Design System: Button](https://design-system.service.gov.uk/components/button/), [Microsoft Style Guide: Capitalization](https://learn.microsoft.com/en-us/style-guide/capitalization) | Read the label without the screen around it. "Delete project" is clear, and "OK" and "Submit" are not. |
| CON-05 | Keep the label visible outside the field. Do not use placeholder text as a label. | [NN/g: Placeholders in form fields](https://www.nngroup.com/articles/form-design-placeholders/) | Type in each field. Its label stays in view. An example of the format is in the help text. |
| CON-06 | Put an error message next to its cause. Say what is wrong and how to fix it. Do not blame the user, and keep the input. | [NN/g: Error-message guidelines](https://www.nngroup.com/articles/error-message-guidelines/) | Send a form with one wrong value. The message is at the field, it names the correction, and the value stays. |
| CON-07 | Be specific, and use the same words in the field and in the summary at the top. | [GOV.UK Design System: Error message](https://design-system.service.gov.uk/components/error-message/) | Compare the summary of errors with the field messages. Each item has the same words and links to its field. |
