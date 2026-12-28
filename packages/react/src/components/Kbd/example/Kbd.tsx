import Kbd from '@odere-pro/ui-components-kit-react/Kbd';

const list = {
  display: 'grid',
  gap: 'var(--ui-space-3)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
};
const row = { display: 'flex', justifyContent: 'space-between', gap: 'var(--ui-space-7)' };

export default function KbdExample() {
  return (
    <ul role="list" style={list}>
      <li style={row}>
        <span>Find a product in the store</span>
        <Kbd keys={['Ctrl', 'K']} label="Control K" macKeys={['⌘', 'K']} macLabel="Command K" />
      </li>
      <li style={row}>
        <span>Open the orders</span>
        <Kbd keys={['G', 'O']} joinText="then" />
      </li>
      <li style={row}>
        <span>Close the order</span>
        <Kbd keys={['Esc']} label="Escape" />
      </li>
    </ul>
  );
}
