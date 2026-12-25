import { block } from '../02-layout/code.ts';

export const install =
  'npm install @odere-pro/ui-components-kit-astro @odere-pro/ui-components-kit-css';

export const startCode = block([
  '---',
  "import '@odere-pro/ui-components-kit-css/theme.css';",
  "import Button from '@odere-pro/ui-components-kit-astro/Button.astro';",
  "import Card from '@odere-pro/ui-components-kit-astro/Card.astro';",
  '---',
  '',
  '<html lang="en">',
  '  <head>',
  '    <meta charset="utf-8" />',
  '    <meta name="viewport" content="width=device-width" />',
  '    <title>My first page</title>',
  '  </head>',
  '  <body>',
  '    <main>',
  '      <Card title="Count only the open orders" text="The agent changed 2 files.">',
  '        <Fragment slot="actions">',
  '          <Button label="Discard" />',
  '          <Button label="Apply" seal />',
  '        </Fragment>',
  '      </Card>',
  '    </main>',
  '  </body>',
  '</html>',
]);
