import Badge from '@odere-pro/ui-components-kit-react/Badge';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Card from '@odere-pro/ui-components-kit-react/Card';
import Link from '@odere-pro/ui-components-kit-react/Link';

export default function CardExample() {
  return (
    <>
      <h2>Runs of today</h2>
      <Card
        label="Run 41"
        title="Count only the open orders"
        text="The run read 12 files and changed 2 files."
        actions={
          <>
            <Button label="Start the run again" />
            <Link href="/runs/41/" label="Read the log of run 41" />
          </>
        }
      >
        <Badge label="Review" tone="warn" />
      </Card>
    </>
  );
}
