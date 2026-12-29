import CopyButton from '../../components/CopyButton/CopyButton.tsx';
import { copyTexts, type Code } from './code.ts';

type Props = { code: Code };

export default function CodeBlock({ code: { language, description, pieces } }: Props) {
  return (
    <CopyButton {...copyTexts} language={language} description={description}>
      <pre>
        <code>
          {pieces.map(([text, mark], i) => (
            <span key={`${String(i)}-${text}`} data-code={mark}>
              {text}
            </span>
          ))}
        </code>
      </pre>
    </CopyButton>
  );
}
