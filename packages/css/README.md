# @odere-pro/css

The styles of the design library: the theme, the fonts and 1 CSS file for each component. The package needs no framework.

## Install

```bash
npm install @odere-pro/css
```

## Use

Import the theme once, then the style of each component that the page uses. The app needs a bundler that reads CSS, such as Vite or Astro.

```js
import '@odere-pro/css/theme.css';
import '@odere-pro/css/components/button.css';
```

Then write the markup of the component:

```html
<button class="ui-button" type="button" data-variant="plain">Save</button>
```

`theme.css` holds the tokens of `@odere-pro/tokens` and the fonts Geist and Fragment Mono. Each style is in a cascade layer, so a style of the app with no layer wins.

The licence of each font is in its folder: `fonts/geist/OFL.txt` and `fonts/fragment-mono/OFL.txt`.
