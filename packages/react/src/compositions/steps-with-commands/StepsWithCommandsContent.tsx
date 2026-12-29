import '../shared/content.css';
import Callout from '../../components/Callout/Callout.tsx';
import InlineCommand from '../../components/InlineCommand/InlineCommand.tsx';
import List from '../../components/List/List.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import CodeBlock from '../shared/CodeBlock.tsx';
import { copyTexts } from '../shared/code.ts';
import { placed, type Place } from '../shared/sections.ts';
import { answer, call, otherPort, sections, steps, tools, warning } from './data.ts';

export default function StepsWithCommandsContent(place: Place) {
  const items = steps.map(({ text, command, code }) => (
    <li key={text}>
      <p>
        {text}
        {command !== undefined && (
          <>
            {' '}
            <InlineCommand {...copyTexts} command={command} />
          </>
        )}
      </p>
      {code && <CodeBlock code={code} />}
    </li>
  ));
  return (
    <>
      <Section {...placed(sections, 'install', place)}>
        <div className="example-content">
          <Table caption="The tools that you need" head={['Tool', 'Version', 'Job']} rows={tools} />
          <List numbered spread itemsContent={items} />
          <Callout label={warning.label} icon="warning">
            <p>{warning.text}</p>
          </Callout>
        </div>
      </Section>
      <Section {...placed(sections, 'check-the-run', place)}>
        <div className="example-content">
          <p>
            Ask the service for its state. The answer has the state and the count of the orders.
          </p>
          <CodeBlock code={call} />
          <CodeBlock code={answer} />
          <p>
            If a different program uses port 8080, start with a different port:{' '}
            <InlineCommand {...copyTexts} command={otherPort} />
          </p>
        </div>
      </Section>
    </>
  );
}
