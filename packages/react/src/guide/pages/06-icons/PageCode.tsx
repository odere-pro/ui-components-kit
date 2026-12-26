import CopyButton from '../../../components/CopyButton/CopyButton.tsx';

type Props = {
  code: string;
  what: string;
};

export default function PageCode({ code, what }: Props) {
  const texts = {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text',
    errorLabel: 'Error',
  };
  return (
    <CopyButton {...texts} description={what}>
      <pre>
        <code>{code}</code>
      </pre>
    </CopyButton>
  );
}
