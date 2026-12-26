import '@odere-pro/ui-components-kit-css/components/inline-diff.css';
import type { MarkdownTexts } from '@odere-pro/ui-components-kit-core';
import type { DiffNode } from '@odere-pro/ui-components-kit-markdown';
import CopyButton from '../components/CopyButton/CopyButton.tsx';
import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.tsx';
import DiffCode from '../diff/DiffCode.tsx';
import type { DiffWords } from './draw.ts';

type Props = { node: DiffNode; copy: MarkdownTexts['copy']; words: DiffWords };

const signs = { same: '', added: '+ ', removed: '- ' } as const;

export default function Diff({ node, copy, words }: Props) {
  return (
    <CopyButton {...copy} description={node.place}>
      <div className="ui-inline-diff">
        <div data-ui-hunk="">
          <ol role="list">
            {node.lines.map((line, i) => (
              <li key={i} data-change={line.change}>
                <span aria-hidden="true">{signs[line.change]}</span>
                {line.change !== 'same' && <VisuallyHidden text={words[line.change]} />}
                <DiffCode text={line.text} />
              </li>
            ))}
          </ol>
        </div>
      </div>
      <pre hidden>{node.text}</pre>
    </CopyButton>
  );
}
