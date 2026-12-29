import DocLayout from '@odere-pro/ui-components-kit-react/DocLayout';
import PageFoot from '@odere-pro/ui-components-kit-react/PageFoot';
import PartNav from '@odere-pro/ui-components-kit-react/PartNav';

const parts = [
  { id: 'send', number: '1', label: 'Send an order' },
  { id: 'return', number: '2', label: 'Take a return' },
];

const version = {
  text: 'Built from commit {version} of {date}',
  label: 'a1b2c3d',
  href: 'https://example.com/orders-guide/commit/a1b2c3d',
  date: '2026-12-28',
};

export default function PageFootExample() {
  return (
    <DocLayout
      title="Orders guide"
      leftLabel="Parts"
      left={<PartNav label="Parts" parts={parts} />}
    >
      <p>Send each order on the day that the customer pays for it.</p>
      <PageFoot name="Orders guide" version={version} topLabel="Back to top" topHref="#main" />
    </DocLayout>
  );
}
