import InlineCommand from '@odere-pro/ui-components-kit-react/InlineCommand';

export default function InlineCommandExample() {
  return (
    <p>
      {'Run '}
      <InlineCommand
        command="make check"
        label="Copy"
        done="Copied"
        error="Select the text"
        errorLabel="Error"
      />
      {' before you send the change of the store.'}
    </p>
  );
}
