import { part } from '@odere-pro/ui-components-kit-core';
import Frame from '../../Frame/Frame.tsx';
import Part from '../Part.tsx';
import SectionPair from '../../../test/SectionPair.tsx';

type Props = { paragraphs: string[] };

export default function FramedPart({ paragraphs }: Props) {
  return (
    <Frame leftLabel="Site" rightLabel="On this page">
      <Part {...part.fixtures.default}>
        <SectionPair paragraphs={paragraphs} />
      </Part>
    </Frame>
  );
}
