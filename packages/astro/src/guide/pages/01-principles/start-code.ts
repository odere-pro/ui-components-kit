import { block } from '../02-layout/code.ts';

export const install = 'npm install @odere-pro/astro @odere-pro/css';

export const startCode = block([
  '---',
  "import '@odere-pro/css/theme.css';",
  "import Button from '@odere-pro/astro/Button.astro';",
  "import Card from '@odere-pro/astro/Card.astro';",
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
