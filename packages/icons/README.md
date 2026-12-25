# @odere-pro/ui-components-kit-icons

The icons of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): 74 icons at 16 and 20 px, as SVG strings. A bundler keeps only the icons that you import.

## Install

```bash
npm install @odere-pro/ui-components-kit-icons
```

## Use

The name of an icon ends with its size:

```js
import { copy16, iconSize } from '@odere-pro/ui-components-kit-icons';

const button = `<button type="button">${copy16} Copy</button>`;

console.log(button, iconSize('sm'));
```

An icon takes the colour of the text. It is hidden from a screen reader, so give each control a text label.

The drawings are from Fluent System Icons. `NOTICE.md` holds their licence.
