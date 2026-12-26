import type { FrameProps, PageTitleProps } from '@odere-pro/ui-components-kit-core';
import Frame from '../../Frame/Frame.tsx';
import PageTitle from '../PageTitle.tsx';
import StoryList from '../../../test/StoryList.tsx';
import StoryText from '../../../test/StoryText.tsx';

type Props = { frame: FrameProps; title: PageTitleProps; paragraphs: string[] };

const places = ['Home', 'Chats', 'Files'];

export default function AppScreen({ frame, title, paragraphs }: Props) {
  return (
    <Frame {...frame} left={<StoryList items={places} />} header={<PageTitle {...title} />}>
      <StoryText paragraphs={paragraphs} />
    </Frame>
  );
}
