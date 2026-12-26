'use client';

import './copy.css';
import { copy16 } from '@odere-pro/ui-components-kit-icons';
import type { ReactNode } from 'react';
import Button from '../../components/Button/Button.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { useKitTool } from './use-kit-tool.ts';

type Props = { value: string; label: string; children?: ReactNode };

export default function KitCopy({ value, label, children }: Props) {
  const ref = useKitTool(value);
  const labelContent = (
    <>
      <VisuallyHidden text={label} />
      <span key={value} data-ui-copy-label="">
        {value}
      </span>
    </>
  );
  return (
    <div className="kit-copy" data-kit-copy="" ref={ref}>
      <Button
        label={`${label} ${value}`}
        data-label={value}
        data-done="Copied"
        data-error="Select the text"
        data-error-label="Error"
        hidden
        labelContent={labelContent}
      >
        {hasContent(children) ? children : <Icon svg={copy16} />}
      </Button>
      <pre hidden>{value}</pre>
      <span data-ui-copy-live="" aria-live="polite">
        <VisuallyHidden text="" />
      </span>
    </div>
  );
}
