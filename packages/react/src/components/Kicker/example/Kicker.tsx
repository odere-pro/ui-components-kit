import Kicker from '@odere-pro/ui-components-kit-react/Kicker';

export default function KickerExample() {
  return (
    <header style={{ display: 'grid', gap: 'var(--ui-space-3)' }}>
      <Kicker text="Step 2 of 4" />
      <h2>Pick the stores of the report</h2>
    </header>
  );
}
