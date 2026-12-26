import ProgressBar from '@odere-pro/ui-components-kit-react/ProgressBar';

export default function Example() {
  return (
    <>
      <ProgressBar
        label="Stores with a report"
        value={3}
        max={9}
        text="3 of 9"
        detail="Now: store 4"
      />{' '}
      <ProgressBar label="Read so far" value={0} text="0%" template="{percent}%" variant="dotted" />
    </>
  );
}
