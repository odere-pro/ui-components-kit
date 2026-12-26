import type { AppNavProps, FrameProps } from '@odere-pro/ui-components-kit-core';
import { filters16 } from '@odere-pro/ui-components-kit-icons';
import AppNav from '../AppNav.tsx';
import Button from '../../Button/Button.tsx';
import Frame from '../../Frame/Frame.tsx';
import Icon from '../../../Icon.tsx';
import StoryText from '../../../test/StoryText.tsx';

type Props = { frame: FrameProps; nav: AppNavProps; paragraphs: string[]; end?: boolean };

export default function AppNavFramed({ frame, nav, paragraphs, end = false }: Props) {
  const filters = (
    <Button label="Filters" iconAlone>
      <Icon svg={filters16} />
    </Button>
  );
  return (
    <Frame {...frame} left={<AppNav {...nav} end={<>{end && filters}</>} />}>
      <StoryText paragraphs={paragraphs} />
    </Frame>
  );
}
