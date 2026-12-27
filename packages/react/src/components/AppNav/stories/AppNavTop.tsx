import { modeSwitch, type AppNavProps, type FrameProps } from '@odere-pro/ui-components-kit-core';
import AppNav from '../AppNav.tsx';
import Frame from '../../Frame/Frame.tsx';
import ModeSwitch from '../../ModeSwitch/ModeSwitch.tsx';
import StoryText from '../../../test/StoryText.tsx';

type Props = { frame: FrameProps; nav: AppNavProps; paragraphs: string[] };

export default function AppNavTop({ frame, nav, paragraphs }: Props) {
  const bar = <AppNav {...nav} end={<ModeSwitch {...modeSwitch.fixtures.default} />} />;
  return (
    <Frame {...frame} top={bar}>
      <StoryText paragraphs={paragraphs} />
    </Frame>
  );
}
