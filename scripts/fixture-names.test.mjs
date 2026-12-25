import { test } from 'node:test';
import assert from 'node:assert/strict';
import { importedNames } from './fixture-check.mjs';

test('R5-1 importedNames reads the named imports of the scope and skips type imports', () => {
  const names = importedNames(
    "import { a, b as c } from '@odere-pro/ui-components-kit-x';\nimport type { T } from '@odere-pro/ui-components-kit-x';\nimport { d } from 'other';\nimport * as y from '@odere-pro/ui-components-kit-y';\n",
  );
  assert.deepEqual(Object.fromEntries([...names].map(([key, set]) => [key, [...set]])), {
    '@odere-pro/ui-components-kit-x': ['a', 'b'],
    '@odere-pro/ui-components-kit-y': [],
  });
});

test('R5-1 importedNames reads default, mixed, side-effect and re-export forms, and subpaths', () => {
  const names = importedNames(
    [
      "import X, { a } from '@odere-pro/ui-components-kit-x';",
      "import Y from '@odere-pro/ui-components-kit-y';",
      "import '@odere-pro/ui-components-kit-z';",
      "export { b as c, type T } from '@odere-pro/ui-components-kit-x';",
      "export * from '@odere-pro/ui-components-kit-w';",
      "import sheet from '@odere-pro/ui-components-kit-css/theme.css';",
    ].join('\n'),
  );
  assert.deepEqual(Object.fromEntries([...names].map(([key, set]) => [key, [...set].sort()])), {
    '@odere-pro/ui-components-kit-x': ['a', 'b', 'default'],
    '@odere-pro/ui-components-kit-y': ['default'],
    '@odere-pro/ui-components-kit-z': [],
    '@odere-pro/ui-components-kit-w': [],
    '@odere-pro/ui-components-kit-css': [],
  });
});
