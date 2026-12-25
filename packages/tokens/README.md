# @odere-pro/ui-components-kit-tokens

The design tokens of [ui-components-kit](https://github.com/odere-pro/ui-components-kit), as CSS variables with the prefix `--ui-`. The package has a light, a dark and a print mode, and 2 themes.

## Install

```bash
npm install @odere-pro/ui-components-kit-tokens
```

## Use

Import 1 theme file in an app with a bundler that reads CSS, such as Vite or Astro. `tokens.css` is the default theme. `classic.css` is the classic theme.

```js
import '@odere-pro/ui-components-kit-tokens/tokens.css';
import { tokenVar } from '@odere-pro/ui-components-kit-tokens';

document.body.style.background = tokenVar('color-page');
```

`tokenVar('color-page')` gives `var(--ui-color-page)`. In a CSS file, write the variable itself:

```css
.card {
  padding: var(--ui-space-4);
  background: var(--ui-color-page);
}
```

The colours follow the system setting. To set 1 mode, put `data-mode="light"` or `data-mode="dark"` on the `html` element.
