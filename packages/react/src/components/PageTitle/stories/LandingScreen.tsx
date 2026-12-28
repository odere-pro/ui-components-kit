import type { FrameProps, PageTitleProps } from '@odere-pro/ui-components-kit-core';
import Card from '../../Card/Card.tsx';
import CardGrid from '../../CardGrid/CardGrid.tsx';
import Frame from '../../Frame/Frame.tsx';
import Link from '../../Link/Link.tsx';
import Part from '../../Part/Part.tsx';
import PageTitle from '../PageTitle.tsx';
import StoryList from '../../../test/StoryList.tsx';
import StoryText from '../../../test/StoryText.tsx';

type Props = { frame: FrameProps; title: PageTitleProps; paragraphs: string[] };

const places = ['Order', 'Pack', 'Send'];
const cards = [
  {
    value: 'order',
    label: 'I order goods',
    text: 'Find what a store needs this week.',
    link: 'Read part 1',
  },
  {
    value: 'pack',
    label: 'I pack orders',
    text: 'See which shelf to go to first.',
    link: 'Read part 2',
  },
  {
    value: 'send',
    label: 'I send orders',
    text: 'Give each order to the right driver.',
    link: 'Read part 3',
  },
];

export default function LandingScreen({ frame, title, paragraphs }: Props) {
  return (
    <Frame {...frame} left={<StoryList items={places} />} header={<PageTitle {...title} />}>
      <CardGrid
        label="Start here"
        items={cards.map(({ value, label }) => ({ value, label }))}
        card={(item) =>
          cards
            .filter(({ value }) => value === item.value)
            .map(({ value, label, text, link }) => (
              <Card key={value} title={label} text={text} level={2}>
                <Link href={`#${value}`} label={link} />
              </Card>
            ))
        }
      />
      <Part
        id="order"
        number="1"
        kicker=""
        title="Order goods"
        lead="What each store needs."
        level={2}
      >
        <StoryText paragraphs={paragraphs} />
      </Part>
    </Frame>
  );
}
