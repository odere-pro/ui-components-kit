import type { LeadProps } from '@odere-pro/ui-components-kit-core';
import Frame from '../../Frame/Frame.tsx';
import Lead from '../Lead.tsx';

type Props = { leads: LeadProps[] };

export default function FramedLeads({ leads }: Props) {
  return (
    <Frame leftLabel="Site">
      {leads.map((lead, i) => (
        <Lead key={i} {...lead} />
      ))}
    </Frame>
  );
}
