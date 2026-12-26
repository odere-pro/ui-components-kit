'use client';

import './contrast.css';
import { uses } from './contrast.ts';
import { useKitTool } from './use-kit-tool.ts';

type Step = { target: number; says: string };

const steps: readonly Step[] = [
  { target: 1.5, says: 'You see almost nothing.' },
  { target: uses.mark.need, says: 'The least for a shape: an icon, the edge of a field, a bar.' },
  { target: uses.text.need, says: 'The least for text that people read.' },
  { target: 21, says: 'The text colour of this theme on the page. Easy to read.' },
];

function ContrastStep({ target, says }: Step) {
  const ref = useKitTool<HTMLLIElement>();
  return (
    <li data-kit-step={target} ref={ref}>
      <span aria-hidden="true" />
      <strong data-kit-ratio="" />
      <span>{says}</span>
    </li>
  );
}

export default function KitContrastHelp() {
  return (
    <div className="kit-contrast-help">
      <p>
        The number tells how different 2 colours are in lightness. The lowest value is 1, which is
        the same colour 2 times. The highest is 21, which is black on white. A higher number is
        easier to see.
      </p>
      <ul role="list">
        {steps.map((step) => (
          <ContrastStep key={step.target} {...step} />
        ))}
      </ul>
      <p>
        Text needs {uses.text.need}:1 or more. An icon, an edge or a chart mark needs{' '}
        {uses.mark.need}:1 or more, because its lines are thicker than those of a letter. Large
        text, from {'24 px'}, also needs only {uses['large-text'].need}:1. The limits come from WCAG
        2.2 AA, the standard for accessible web pages. If a pair fails, use another token. Do not
        change the colour.
      </p>
    </div>
  );
}
