import './code-block.css';
import CopyButton from '../../../components/CopyButton/CopyButton.tsx';
import { shownCode } from './shown-code.ts';

type Props = {
  code: string;
  what: string;
  file?: string;
};

export default function CodeBlock({ code, what, file }: Props) {
  return (
    <>
      {file !== undefined && (
        <p>
          <code>{file}</code>
        </p>
      )}
      <CopyButton
        label="Copy"
        done="Copied"
        error="Select the text"
        errorLabel="Error"
        description={what}
      >
        <pre className="code-block" role="group" tabIndex={0} aria-label={what}>
          <code>{shownCode(code)}</code>
        </pre>
      </CopyButton>
    </>
  );
}
