import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.tsx';
import Icon from '../Icon.tsx';

type Props = { done: boolean; label: string };

export default function TaskMark({ done, label }: Props) {
  return (
    <>
      <span aria-hidden="true">{done && <Icon svg={checkmark16} />}</span>
      <VisuallyHidden text={`${label} `} />
    </>
  );
}
