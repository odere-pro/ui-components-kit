import Divider from '@odere-pro/ui-components-kit-react/Divider';

export default function DividerExample() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ui-space-7)' }}>
      <p>The store opens at 8:00.</p>
      <Divider />
      <p>The report starts at 18:00.</p>
    </div>
  );
}
