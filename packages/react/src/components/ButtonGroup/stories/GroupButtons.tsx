import type { ButtonProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';

export default function GroupButtons({ buttons }: { buttons: ButtonProps[] }) {
  return buttons.map((button, i) => <Button key={i} {...button} />);
}
