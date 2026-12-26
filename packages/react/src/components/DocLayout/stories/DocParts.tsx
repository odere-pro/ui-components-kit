import { part } from '@odere-pro/ui-components-kit-core';
import Part from '../../Part/Part.tsx';
import SectionPair from '../../../test/SectionPair.tsx';

type Props = { paragraphs: string[] };

const fixture = part.fixtures.inDocLayout ?? part.fixtures.default;

export default function DocParts({ paragraphs }: Props) {
  return (
    <Part {...fixture}>
      <SectionPair paragraphs={paragraphs} level={3} />
    </Part>
  );
}
