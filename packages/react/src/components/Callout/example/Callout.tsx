import Callout from '@odere-pro/ui-components-kit-react/Callout';

export default function CalloutExample() {
  return (
    <>
      <Callout label="Note">
        <p>The report counts only the open orders.</p>
      </Callout>
      <Callout label="Warning: a new run replaces the report" icon="warning">
        <p>Save a copy of the report before you start the run.</p>
      </Callout>
    </>
  );
}
