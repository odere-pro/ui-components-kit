import { Fragment } from 'react';
import Badge from '../../components/Badge/Badge.tsx';
import Button from '../../components/Button/Button.tsx';
import FilterBar from '../../components/FilterBar/FilterBar.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import { placed, type Place } from '../../compositions/shared/sections.ts';
import { caseId, cases, checkLabel, filterBar, resultOf, sections } from './cases.ts';

const head = ['Case', 'Order', 'Check', 'Result'];

const rows = cases.map((one) => {
  const { name, order, check, expected, found } = one;
  const { value, label, tone } = resultOf(one);
  return (
    <Fragment key={name}>
      <tr id={caseId(name)} data-values={`${value} ${check}`}>
        <th scope="row" data-short="">
          {name}
        </th>
        <td>{order}</td>
        <td data-short="">{checkLabel(check)}</td>
        <td data-short="">
          <Badge label={label} tone={tone} />
        </td>
      </tr>
      <tr data-part="detail-row">
        <td colSpan={4}>
          <h4>{`Case ${name}`}</h4>
          <p>{`Expected: ${expected}. Found: ${found}.`}</p>
          <Button label="Close" data-value="dismiss" />
        </td>
      </tr>
    </Fragment>
  );
});

export default function CasesContent(place: Place) {
  return (
    <Section {...placed(sections, 'test-cases', place)}>
      <div className="example-content">
        <p>Press a row to see what the test expected and what it found.</p>
        <FilterBar {...filterBar} />
        <Table
          id={filterBar.table}
          caption="Test cases"
          head={head}
          rows={[]}
          rowsContent={
            <>
              <thead>
                <tr>
                  {head.map((name) => (
                    <th key={name} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody data-closed-label="Details closed" data-open-label="Details open">
                {rows}
              </tbody>
            </>
          }
        />
      </div>
    </Section>
  );
}
