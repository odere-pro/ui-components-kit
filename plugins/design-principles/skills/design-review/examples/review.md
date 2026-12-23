---
description: "Example of a report of the skill design-review: a member page, reviewed from its code."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Review: Members

- **Input:** code, `tests/fixtures/invite.html`
- **User and job:** a team lead invites a new member and removes an old one (assumed)
- **Result:** 2 Blocker, 3 Major, 1 Minor

## Findings

### 1. Blocker: One click on a small picture removes a member, with no way back

- **Place:** `tests/fixtures/invite.html`, `<img src="bin.svg"`
- **Effect:** a lead who misses the target removes a colleague. The page has no Undo and no question.
- **Principle:** USE-02, give a clear way out of each state ([source](https://www.nngroup.com/articles/user-control-and-freedom/))
- **Fix:** remove the member and show "Ana Ruiz removed" with Undo. If the server cannot take it back, ask first.

### 2. Blocker: The remove control does not work with a keyboard or a screen reader

- **Place:** `tests/fixtures/invite.html`, `<img src="bin.svg"`
- **Effect:** a picture gets no focus, no name and no key press. A person who does not use a mouse cannot remove a member.
- **Principle:** ACC-09, use native HTML first ([source](https://www.w3.org/WAI/ARIA/apg/))
- **Fix:** use `<button aria-label="Remove Ana Ruiz">` around the picture, with an empty `alt`. Give it a size of 24 by 24 px or more (ACC-02).

### 3. Major: The status of a member is only a colour

- **Place:** `tests/fixtures/invite.html`, `<span class="dot on">`
- **Effect:** a person who does not see red and green as different, or who uses a screen reader, cannot tell who is active.
- **Principle:** COL-03, never use colour as the only signal ([source](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html))
- **Fix:** write the word "Active" or "Not active" next to the dot.

### 4. Major: The note has a contrast of 3.03:1

- **Place:** `tests/fixtures/invite.html`, `.note { color: #949494; }`
- **Effect:** a person with low vision, or with a phone in the sun, misses that the invitation ends after 7 days.
- **Principle:** COL-01, body text needs 4.5:1 or more ([source](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html))
- **Fix:** use a darker grey. Text needs 4.5:1.

### 5. Major: The edge of the field has a contrast of 1.67:1

- **Place:** `tests/fixtures/invite.html`, `.field { border: 1px solid #c8c8c8; }`
- **Effect:** a person with low vision does not see where the field is.
- **Principle:** COL-02, control edges need 3:1 or more ([source](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html))
- **Fix:** use a darker border. An edge needs 3:1.

### 6. Minor: The button says "OK"

- **Place:** `tests/fixtures/invite.html`, `<button class="main">`
- **Effect:** the lead must read the page again to know that the button sends an email.
- **Principle:** CON-04, a button label is a verb for its action ([source](https://design-system.service.gov.uk/components/button/))
- **Fix:** write "Send invitation".

## Keep

- The field has a visible label that is linked to it.
- The page has one main button, and its text passes with 6.09:1.

## Not checked

- The layout at 320 px and the wrapping of a long name: the code did not run in a browser.
- The list with no member, with 200 members and for a person who cannot remove a member: the code has none of these states.
- What the page says after a send or after an error: `removeMember` and the send action are not in the file.

## Questions

- Can the server restore a removed member? The answer decides between Undo and a question.
