# @odere-pro/ui-components-kit-icons

## 1.1.0

### Minor Changes

- db4405a: The icon `fingerprint` at 16 and 20 px, for a sign-in or a step that the device of the user confirms.
- 6eeff44: The ModeSwitch shows an icon in place of its text: a sun in the dark mode, and a moon in the light mode. The fill is the same in both modes. The `label` stays required, and a screen reader reads it. The icon set has 2 new icons, `weatherSunny` and `weatherMoon`.

## 1.0.0

No changes in this release.

## 0.6.0

### Minor Changes

- 09f2883: Add 3 parts for a form. The new ErrorSummary lists each error with a link to its field, and takes the focus after a send. A Checkbox has the new props `indeterminate`, for a box above a group with some options chosen, and `labelHidden`, for a box in a row of a table. A Field, a TextArea, a Slider, a Select, a MultiSelect, an Autocomplete, an OptionGroup and a CheckboxGroup have the new prop `filledLabel`, which shows who filled the value until the user changes it. The icon `subtract` is new

## 0.5.0

### Minor Changes

- 2615632: 9 more icons at 16 and 20 px: `panelBottom`, `options`, `bookOpen`, `textAlignLeft`, `dataPie`, `tag`, `organization`, `checkboxChecked` and `history`. The set now has 74 icons.

## 0.4.0

### Minor Changes

- 75c3cc8: The Astro package holds the facts of its components for a coding agent in `dist/facts`: when to use a component, its props, slots and events, an example, the page patterns and the theme. Each package has the licence MIT.
- 0463f46: The first release: 65 icons at 16 and 20 px, as SVG strings.
  
  - Each icon has 1 export for each size, such as `copy16`, so a bundler keeps only the icons that you import.
  - `iconSizes` and `iconSize` give the sizes.
  - The drawings are from Fluent System Icons.

### Patch Changes

- 75c3cc8: Each package has its changelog, so an upgrade can read the changes with no network. The theme example of the facts passes the contrast of each pair.
