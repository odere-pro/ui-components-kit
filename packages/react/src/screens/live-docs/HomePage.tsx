import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
import Card from '../../components/Card/Card.tsx';
import CardGrid from '../../components/CardGrid/CardGrid.tsx';
import Link from '../../components/Link/Link.tsx';
import PageTitle from '../../components/PageTitle/PageTitle.tsx';
import PartNav from '../../components/PartNav/PartNav.tsx';
import Popover from '../../components/Popover/Popover.tsx';
import ProgressBar from '../../components/ProgressBar/ProgressBar.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import ApiReferenceContent from '../../compositions/api-reference/ApiReferenceContent.tsx';
import BudgetChartContent from '../../compositions/budget-chart/BudgetChartContent.tsx';
import CommandReferenceContent from '../../compositions/command-reference/CommandReferenceContent.tsx';
import DiagramWithAKeyContent from '../../compositions/diagram-with-a-key/DiagramWithAKeyContent.tsx';
import QuestionsContent from '../../compositions/questions/QuestionsContent.tsx';
import StepsWithCommandsContent from '../../compositions/steps-with-commands/StepsWithCommandsContent.tsx';
import Icon from '../../Icon.tsx';
import AboutContent from './AboutContent.tsx';
import CasesContent from './CasesContent.tsx';
import DocsPart from './DocsPart.tsx';
import DocsSite from './DocsSite.tsx';
import { documentHref } from './documents.ts';
import { partLinks, parts, readers } from './page.ts';

const start = 'Start';
const placeTemplate = 'Part {part} of {total}';

const nav = (
  <>
    <Popover
      label="Parts"
      iconAlone
      className="live-docs-list"
      icon={<Icon svg={textBulletListLtr16} />}
    >
      <PartNav label="Parts of the docs" parts={partLinks} />
    </Popover>
    <p className="live-docs-place">
      <span data-ui-counter="" data-text={placeTemplate} data-start={start}>
        {start}
      </span>
    </p>
    <div className="live-docs-parts">
      <PartNav label="Parts" parts={partLinks} />
    </div>
  </>
);

const foot = (
  <>
    <ProgressBar
      className="live-docs-bar"
      label="Read so far"
      value={0}
      text="0%"
      template="{percent}%"
      detail={start}
      detailTemplate={placeTemplate}
      detailStart={start}
      variant="dotted"
    />
    <ul className="live-docs-links">
      <li>
        <Link href={documentHref('sent-orders')} label="Documents" />
      </li>
      <li>
        <Link
          href="https://example.com/store-orders"
          label="Code"
          external
          externalHint="(opens in a new tab)"
        />
      </li>
    </ul>
  </>
);

const header = (
  <PageTitle
    title="Store orders"
    lead="The docs of the service that each store uses to send its orders."
    tallMesh
  />
);

const outline = parts.map(({ number, title, items }) => (
  <Toc key={number} part={number} label={`Sections of ${title}`} items={items} />
));

const cardOf = (value: string) =>
  readers
    .filter((reader) => reader.value === value)
    .map(({ title, text, link }) => (
      <Card key={value} level={2} title={title} text={text}>
        <Link {...link} />
      </Card>
    ));

export default function HomePage() {
  return (
    <DocsSite isHome nav={nav} foot={foot} header={header} outline={outline}>
      <CardGrid
        label="Start here"
        items={readers.map(({ value, title }) => ({ value, label: title }))}
        card={({ value }) => cardOf(value)}
      />
      <DocsPart id="about">
        <AboutContent part="1" level={3} />
      </DocsPart>
      <DocsPart id="set-up">
        <StepsWithCommandsContent part="2" level={3} />
      </DocsPart>
      <DocsPart id="architecture">
        <DiagramWithAKeyContent part="3" level={3} />
      </DocsPart>
      <DocsPart id="reference">
        <CommandReferenceContent part="4" level={3} />
        <ApiReferenceContent part="4" first={2} level={3} />
      </DocsPart>
      <DocsPart id="faq">
        <QuestionsContent level={3} />
      </DocsPart>
      <DocsPart id="results">
        <BudgetChartContent part="6" level={3} />
        <CasesContent part="6" first={3} level={3} />
      </DocsPart>
    </DocsSite>
  );
}
