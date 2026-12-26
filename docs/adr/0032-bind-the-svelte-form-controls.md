---
description: 'Decision record: an app can write bind:value, bind:values and bind:checked on the form controls of the Svelte library.'
tags: [adr, svelte]
timestamp: 2026-12-26T00:30:00Z
---

# ADR 0032: Let an app bind the value of a Svelte form control

Bottom line: the 10 form controls of the Svelte library with a value take `bind:value`, `bind:values` or `bind:checked`. The props, the HTML and the Astro library stay as they are.

## Status

Accepted on 2026-12-26. The owner said: "Yes, add them".

## Context

- The value of a form control was only its first value. An app had to read the input of the user from a form or an event.
- A Svelte developer expects `bind:value` on a form control.
- Astro has no such feature, and [record 0028](0028-separate-libraries-equal-output.md) asks for equal HTML.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | No `bind:` | Each app writes its own code for the input |
| B | `bind:` on the native elements inside a component | It also changes a control with no `bind:`: a new value of the app then removes the input of the user |
| C (chosen) | A helper, `twoWay`, that keeps the 2 cases apart | A helper of our own, with its tests |

## Decision

- `bind:value` works on Field, TextArea, Select, Autocomplete, OptionGroup and Slider. `bind:values` works on CheckboxGroup and MultiSelect. `bind:checked` works on Checkbox and Option.
- A control with no `bind:` behaves as before, and as in Astro.
- A form reset gives the last value that the app itself gave, to the control and to the app.
- The FileField has no value in the contract, so it has no `bind:`.

## Consequences

- The Svelte library does more than the Astro library here. The outside check stays green, because the HTML is equal.
- The facts for agents name each prop that takes `bind:`. They read it from the component.

Back to the [index of the records](README.md).
