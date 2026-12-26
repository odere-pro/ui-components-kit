'use client';

import '../../kit/copy.css';
import { copy16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../../components/Button/Button.tsx';
import VisuallyHidden from '../../../components/VisuallyHidden/VisuallyHidden.tsx';
import { bindKitTool } from '../../kit/bind.ts';
import { linesOf } from './role-code.ts';
import Icon from '../../../Icon.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  role: string;
  name: string;
};

export default function RoleCopy({ role: id, name }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindKitTool, id);
  const label = `Copy the 4 lines of ${name}`;
  return (
    <div className="kit-copy" data-kit-copy="" ref={ref}>
      <Button
        label={label}
        data-label={label}
        data-done="Copied"
        data-error="Select the text"
        data-error-label="Error"
        hidden
        labelContent={<span data-ui-copy-label="">{label}</span>}
      >
        <Icon svg={copy16} />
      </Button>
      <pre hidden>{linesOf(id).join('\n')}</pre>
      <span data-ui-copy-live="" aria-live="polite">
        <VisuallyHidden text="" />
      </span>
    </div>
  );
}
