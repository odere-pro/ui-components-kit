import '../shared/content.css';
import Badge from '../../components/Badge/Badge.tsx';
import Callout from '../../components/Callout/Callout.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import CodeBlock from '../shared/CodeBlock.tsx';
import { placed, type Place } from '../shared/sections.ts';
import { answer, call, endpoints, missing, noApi, sections, statusCodes } from './data.ts';

type Props = Place & { hasApi?: boolean };

const endpointRows = (
  <>
    <thead>
      <tr>
        <th scope="col">Endpoint</th>
        <th scope="col">Job</th>
        <th scope="col">Answers</th>
      </tr>
    </thead>
    <tbody>
      {endpoints.map(({ method, path, does, codes }) => (
        <tr key={path}>
          <th scope="row" data-short="">
            <Badge label={method} /> <code>{path}</code>
          </th>
          <td>{does}</td>
          <td data-short="">{codes}</td>
        </tr>
      ))}
    </tbody>
  </>
);

export default function ApiReferenceContent({ hasApi = true, ...place }: Props) {
  if (!hasApi)
    return (
      <Section {...placed(sections, 'endpoints', place)}>
        <Callout label={noApi.label}>
          <p>{noApi.text}</p>
        </Callout>
      </Section>
    );
  return (
    <>
      <Section {...placed(sections, 'endpoints', place)}>
        <Table
          caption="Endpoints"
          captionHidden
          head={['Endpoint', 'Job', 'Answers']}
          rows={[]}
          rowsContent={endpointRows}
        />
      </Section>
      <Section {...placed(sections, 'example-call', place)}>
        <div className="example-content">
          <p>The call marks order 1042 as sent. The answer has the new state and its time.</p>
          <CodeBlock code={call} />
          <CodeBlock code={answer} />
        </div>
      </Section>
      <Section {...placed(sections, 'status-codes', place)}>
        <Table
          caption="Status codes"
          captionHidden
          head={['Code', 'Meaning', 'What you do']}
          rows={statusCodes}
        />
      </Section>
      <Section {...placed(sections, 'not-in-the-api', place)}>
        <Callout label={missing.label}>
          <p>{missing.text}</p>
        </Callout>
      </Section>
    </>
  );
}
