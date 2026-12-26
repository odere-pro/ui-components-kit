import { block } from '../02-layout/code.ts';

export const install =
  'npm install @odere-pro/ui-components-kit-react @odere-pro/ui-components-kit-css';

export const startCode = block([
  "import '@odere-pro/ui-components-kit-css/theme.css';",
  "import Button from '@odere-pro/ui-components-kit-react/Button';",
  "import Card from '@odere-pro/ui-components-kit-react/Card';",
  '',
  'export default function FirstPage() {',
  '  return (',
  '    <main>',
  '      <title>My first page</title>',
  '      <Card',
  '        title="Count only the open orders"',
  '        text="The agent changed 2 files."',
  '        actions={',
  '          <>',
  '            <Button label="Discard" />',
  '            <Button label="Apply" seal />',
  '          </>',
  '        }',
  '      />',
  '    </main>',
  '  );',
  '}',
]);
