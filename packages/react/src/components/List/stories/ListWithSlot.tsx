import { list } from '@odere-pro/ui-components-kit-core';
import Link from '../../Link/Link.tsx';
import List from '../List.tsx';

const small = {
  marginBlockStart: 'var(--ui-space-6)',
  color: 'var(--ui-color-muted)',
  fontSize: 'var(--ui-type-small-size)',
  lineHeight: 'var(--ui-type-small-line-height)',
};

export default function ListWithSlot() {
  return (
    <>
      <List
        numbered
        itemsContent={
          <>
            <li>
              Read the <Link href="/orders" label="report of the orders" />.
            </li>
            <li>
              Run <code>make report</code>:
              <List items={[{ text: 'for the day' }, { text: 'for the week' }]} numbered />
            </li>
            <li>
              <p>Send the 2 files to the store.</p>
              <p>The store reads them at 8:00.</p>
            </li>
          </>
        }
      />
      <div data-small="" style={small}>
        <List {...list.fixtures.tasks} />
      </div>
    </>
  );
}
