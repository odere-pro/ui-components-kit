import './example.css';
import AppNav from '../../../components/AppNav/AppNav.tsx';
import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Frame from '../../../components/Frame/Frame.tsx';
import Kicker from '../../../components/Kicker/Kicker.tsx';
import Lead from '../../../components/Lead/Lead.tsx';
import StatTiles from '../../../components/StatTiles/StatTiles.tsx';
import Table from '../../../components/Table/Table.tsx';
import RoleRow from './RoleRow.tsx';
import { pages, tiles } from '../02-layout/app-data.ts';

export default function ExamplePage() {
  return (
    <Frame
      leftLabel="Navigation"
      left={
        <AppNav label="Pages" appName="Design library" menuLabel="List of pages" items={pages} />
      }
    >
      <article className="example-page">
        <RoleRow role="label">
          <Kicker text="Report" />
        </RoleRow>
        <RoleRow role="h1" phone="h2">
          <h1>The week of the agents</h1>
        </RoleRow>
        <RoleRow role="lead" phone="body">
          <Lead text="4 agents did 2,140 runs, and 1 run stopped with an error." />
        </RoleRow>
        <RoleRow role="figure" part="[data-part='value']">
          <StatTiles tiles={tiles} />
        </RoleRow>
        <RoleRow role="h2" group>
          <h2>What changed</h2>
        </RoleRow>
        <RoleRow role="body">
          <p>
            The agents moved the docs to a new folder. They also raised the timeout of the runner,
            because the link check was too slow at night.
          </p>
        </RoleRow>
        <RoleRow role="code" part="code">
          <p>
            The new value is in <code>runner.ts</code>.
          </p>
        </RoleRow>
        <RoleRow role="h3" group>
          <h3>The runs with a question</h3>
        </RoleRow>
        <RoleRow role="small" part="caption">
          <Table
            caption="Runs that wait for you"
            head={['Run', 'Question']}
            rows={[
              ['41', 'Use another file name?'],
              ['42', 'Delete the old folder?'],
            ]}
          />
        </RoleRow>
        <RoleRow role="h4" part="[data-part='title']">
          <Card
            title="Use another file name?"
            text="The folder has a file with this name."
            level={4}
          />
        </RoleRow>
        <RoleRow role="button" part="button">
          <Button label="Answer the agent" seal />
        </RoleRow>
      </article>
    </Frame>
  );
}
