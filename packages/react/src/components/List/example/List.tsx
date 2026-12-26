import Link from '@odere-pro/ui-components-kit-react/Link';
import List from '@odere-pro/ui-components-kit-react/List';

const steps = [{ text: 'Count the open orders.' }, { text: 'Write the report.' }];
const tasks = [
  { text: 'Count the money', checked: true },
  { text: 'Open the door', checked: false },
];
const files = [{ text: 'The orders of the day' }, { text: 'The late orders' }];

export default function ListExample() {
  return (
    <>
      <List items={steps} numbered />
      <List items={tasks} doneLabel="Done" openLabel="Open" />
      <List
        itemsContent={
          <>
            <li>
              Read the <Link href="/reports/orders" label="report of the orders" />.
            </li>
            <li>
              Run <code>make report</code>, then check 2 files:
              <List items={files} />
            </li>
          </>
        }
      />
    </>
  );
}
