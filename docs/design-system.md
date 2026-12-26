---
description: "The design system: layers, themes and modes, the way from a spec to 3 libraries, parity, and how to use and extend it."
tags: [design, docs]
timestamp: 2026-12-20T21:00:00Z
---

# Design system

Bottom line: the design library is one design system with 3 native component libraries, for Astro, Svelte and React. One spec for each component is the source. The 3 libraries follow the spec and share the same tokens and styles. React is a private library: it has only a part of the components, and it is not published.

## Layers

Dependencies point one way. A package never imports from a package on its right.

`tokens` → `css` → `core` → `astro` | `svelte` | `react`

| Layer | Package | What it holds |
|---|---|---|
| Tokens | `@odere-pro/ui-components-kit-tokens` | The design values in the DTCG format. The build makes CSS variables, JavaScript and type files |
| CSS | `@odere-pro/ui-components-kit-css` | The theme and one CSS file for each component. This is the one styling source of the 3 libraries |
| Core | `@odere-pro/ui-components-kit-core` | Behaviour in TypeScript with no framework. The contract of each component: prop types and named fixtures |
| Libraries | `@odere-pro/ui-components-kit-astro`, `@odere-pro/ui-components-kit-svelte`, `@odere-pro/ui-components-kit-react` | The components and layouts of one framework |

The folder `specs/` holds one spec for each component. A spec gives the purpose, the anatomy, the props, the states, the interaction, the accessibility rules, the tokens used and do and do not.

## Token layers

The token file has 3 layers. Each layer refers only to the layer before it.

1. Primitive: raw scales, such as colours, sizes and steps of type.
2. Semantic: roles, such as ground, text and accent. A role points to a primitive.
3. Component: the values of one component. A component token points to a semantic token.

A component style follows rule DS-3 of [the design standard](standard/design-standard.md): `--ui-*` variables only. The token lint fails on a variable with no token.

## Themes and modes

- A theme is a full set of semantic values. The default theme comes from the design direction that the owner picked. [design/](design/README.md) holds its rules.
- The second theme is classic. C-9 of [colour.md](design/colour.md) gives its colours. Its fonts are those of the default theme, T-1 of [type.md](design/type.md). Each theme has its own token CSS file: `tokens.css` for the default theme and `classic.css` for classic.
- A mode changes the semantic values inside a theme. The modes are light, dark and print. The owner gave the print values, as [record 0018](adr/0018-print-mode.md) says: C-8 of [colour.md](design/colour.md) holds them. Each of the 3 modes is live.
- A theme and a mode together select the values. Primitive and component tokens stay the same.
- The contrast test checks the text contrast of each theme and each mode that has values. The test is on the never-cut line.
- The toolbar of each Storybook switches the theme and the mode.

## Direction of the page

The library supports pages from left to right only.

## Design rules and the guide

- [design/](design/README.md) is the one home of each design rule. Each rule has an ID, for example K-3 for the Badge.
- A spec cites the rule ID and gives its value. A value that no rule gives is a question to the owner in the spec, not a choice of the spec.
- When the owner answers a question, the rule goes into `design/` first. Then each spec that cites it changes to match.
- The guide in Storybook shows the rules of `design/` on live components, in the order of [design/README.md](design/README.md). If the guide and a file disagree, the file is correct.
- After each rule change, the guide changes too. Step 8 of [design/AGENTS.md](design/AGENTS.md) gives the step.

## From a spec to 3 libraries

1. Write the spec in `specs/`, with the words of the project vocabulary.
2. Add or change the tokens that the spec names.
3. Write the CSS file of the component in `@odere-pro/ui-components-kit-css`. Use class names, `data-variant` and ARIA (Accessible Rich Internet Applications) state selectors.
4. Write the contract in `@odere-pro/ui-components-kit-core`: the prop types and the named fixtures.
5. Build the component in each library: `.astro`, `.svelte` and `.tsx`. Each one uses the same CSS classes and the same behaviour code.
6. Write one story for each fixture. A story has the same id in each library.
7. Run the checks. The spec-coverage script reads each spec. It fails on a spec with no implementation, no story for a fixture or no test in a library.

## Parity

Parity means that the 3 libraries give the same result for the same story id.

- The parity test mounts the same story in the 3 built Storybooks.
- It compares the Document Object Model (DOM), the accessibility tree and the screenshot.
- A difference fails the check. The agent `ds-parity-checker` finds and reports differences.
- Parity needs the Svelte and React libraries. Until they exist, the test runs on the libraries that exist. React is private, so a check compares only the components that it has.

## Use the system

1. Pick the package of your framework: `@odere-pro/ui-components-kit-astro`, `@odere-pro/ui-components-kit-svelte` or `@odere-pro/ui-components-kit-react`.
2. Install it. Import the CSS of the theme once, at the root of the app: `@odere-pro/ui-components-kit-css/theme.css`. For the classic theme, import `@odere-pro/ui-components-kit-tokens/classic.css` after it, outside any cascade layer. Its blocks have the same selectors as `tokens.css`, and unlayered rules win over the `tokens` layer.
3. Import a component and pass the props that its spec lists.
4. Set the mode on the root element of the page.
5. Use `--ui-*` variables for your own styles. Do not use raw values.

## Extend the system

- Add a component: write the spec, then follow the steps in "From a spec to 3 libraries".
- Change a token: follow [guides/change-a-token.md](guides/change-a-token.md).
- Add a theme: add the semantic values for each mode. The contrast test must pass.
- Use only approved terms in names. The vocabulary lint fails on a term that is not approved.
- Run `make check` before each commit.

## Related guides

- [The index of the guides](README.md)
