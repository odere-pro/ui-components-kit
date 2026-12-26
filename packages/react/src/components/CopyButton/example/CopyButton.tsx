import CopyButton from '@odere-pro/ui-components-kit-react/CopyButton';

export default function CopyButtonExample() {
  return (
    <CopyButton
      label="Copy"
      done="Copied"
      error="Select the text"
      errorLabel="Error"
      description="the install command"
    >
      <pre>
        <code>pnpm add @odere-pro/ui-components-kit-react</code>
      </pre>
    </CopyButton>
  );
}
