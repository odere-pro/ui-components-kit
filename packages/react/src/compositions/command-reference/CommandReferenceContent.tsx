import '../shared/content.css';
import FilterBar from '../../components/FilterBar/FilterBar.tsx';
import InlineCommand from '../../components/InlineCommand/InlineCommand.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import { copyTexts } from '../shared/code.ts';
import { placed, type Place } from '../shared/sections.ts';
import { commands, filterBar, groupLabel, rowId, sections } from './data.ts';

export default function CommandReferenceContent(place: Place) {
  const rows = (
    <>
      <thead>
        <tr>
          <th scope="col">Command</th>
          <th scope="col">Job</th>
          <th scope="col">Group</th>
        </tr>
      </thead>
      <tbody>
        {commands.map(({ command, task, group }) => (
          <tr key={command} id={rowId(command)} data-values={group}>
            <th scope="row" data-short="">
              <InlineCommand {...copyTexts} command={command} />
            </th>
            <td>{task}</td>
            <td data-short="">{groupLabel(group)}</td>
          </tr>
        ))}
      </tbody>
    </>
  );
  return (
    <Section {...placed(sections, 'commands', place)}>
      <div className="example-content">
        <p>Press a command to copy it. Run it in the folder of the project.</p>
        <FilterBar {...filterBar} />
        <Table
          id={filterBar.table}
          caption="Commands"
          head={['Command', 'Job', 'Group']}
          rows={[]}
          rowsContent={rows}
        />
      </div>
    </Section>
  );
}
