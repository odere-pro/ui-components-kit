# @odere-pro/core

The logic of the design library with no framework: the contract of each component and the behaviour code for the browser.

## Install

```bash
npm install @odere-pro/core
```

## Use

A contract gives the props of a component. Its check lists each problem of a set of props:

```js
import { buttonProblems } from '@odere-pro/core';

console.log(buttonProblems({ label: 'Save' }));
```

The example prints `[]`, because the props have no problem.

A behaviour binds the markup of a component in the browser. The packages of the frameworks, such as `@odere-pro/astro`, write this markup and bind the behaviour for you.
