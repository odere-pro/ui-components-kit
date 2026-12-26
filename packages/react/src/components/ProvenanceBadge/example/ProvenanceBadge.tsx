import ProvenanceBadge from '@odere-pro/ui-components-kit-react/ProvenanceBadge';

export default function ProvenanceBadgeExample() {
  return (
    <div>
      <ProvenanceBadge id="summary-writer" label="Written by" agent="agent-2" />
      <p aria-describedby="summary-writer" style={{ color: 'var(--ui-color-muted)' }}>
        The north store has 14 more open orders than last week.
      </p>
    </div>
  );
}
