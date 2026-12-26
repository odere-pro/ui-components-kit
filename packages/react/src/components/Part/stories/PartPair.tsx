import { part } from '@odere-pro/ui-components-kit-core';
import Part from '../Part.tsx';
import SectionPair from '../../../test/SectionPair.tsx';

type Props = { paragraphs: string[] };

const first = part.fixtures.default;
const second = part.fixtures.noLead ?? part.fixtures.default;

export default function PartPair({ paragraphs }: Props) {
  return (
    <>
      <Part {...first}>
        <SectionPair paragraphs={paragraphs} prefix="first-" />
      </Part>
      <Part {...second}>
        <SectionPair paragraphs={paragraphs} prefix="second-" />
      </Part>
    </>
  );
}
