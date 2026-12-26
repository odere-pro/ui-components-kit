import { markdown } from '@odere-pro/ui-components-kit-core';
import BulletChart from '../../components/BulletChart/BulletChart.tsx';
import Figure from '../../components/Figure/Figure.tsx';
import LineChart from '../../components/LineChart/LineChart.tsx';
import List from '../../components/List/List.tsx';
import Markdown from '../../components/Markdown/Markdown.tsx';
import Part from '../../components/Part/Part.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import Quote from '../../components/Quote/Quote.tsx';
import Section from '../../components/Section/Section.tsx';
import StatTiles from '../../components/StatTiles/StatTiles.tsx';
import about from './about.md?raw';
import cause from './cause.md?raw';
import { chart, nextSteps, target, texts, tiles, titleOf } from './data.ts';
import { AllStores, LateOrders } from './ReportTables.tsx';

const words = markdown.fixtures.default.texts;

export default function ReportContent() {
  return (
    <Part id="report" number="1" kicker="" title={texts.title} lead={texts.lead} level={2}>
      <Section id="numbers" title={titleOf('numbers')} level={3}>
        <StatTiles tiles={tiles} />
      </Section>
      <Section id="days" title={titleOf('days')} level={3}>
        <Figure caption={texts.days}>
          <LineChart {...chart} />
        </Figure>
      </Section>
      <Section id="targets" title={titleOf('targets')} level={3}>
        <Figure caption={texts.targets}>
          <BulletChart {...target} />
        </Figure>
      </Section>
      <Section id="late" title={titleOf('late')} level={3}>
        <LateOrders />
        <div className="weekly-report-text">
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <Markdown className="weekly-report-agent" text={cause} texts={words} />
        </div>
        <div className="weekly-report-text">
          <p>The manager of the store in Lund says:</p>
          <Quote text="The blanket is here, and the buyer asks for it each day. We only need a box to send it in." />
        </div>
      </Section>
      <Section id="stores" title={titleOf('stores')} level={3}>
        <AllStores />
      </Section>
      <Section id="next" title={titleOf('next')} level={3}>
        <div className="weekly-report-text">
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <List className="weekly-report-agent" numbered items={nextSteps} />
        </div>
      </Section>
      <Section id="about" title={titleOf('about')} level={3}>
        <Markdown text={about} texts={words} />
      </Section>
    </Part>
  );
}
