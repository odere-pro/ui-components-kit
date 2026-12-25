# @odere-pro/ui-components-kit-core

The logic of [ui-components-kit](https://github.com/odere-pro/ui-components-kit) with no framework: the contract of each component and the behaviour code for the browser.

## Install

```bash
npm install @odere-pro/ui-components-kit-core
```

## Use

A contract gives the props of a component. Its check lists each problem of a set of props:

```js
import { buttonProblems } from '@odere-pro/ui-components-kit-core';

console.log(buttonProblems({ label: 'Save' }));
```

The example prints `[]`, because the props have no problem.

A behaviour binds the markup of a component in the browser. The packages of the frameworks, such as `@odere-pro/ui-components-kit-astro`, write this markup and bind the behaviour for you.
