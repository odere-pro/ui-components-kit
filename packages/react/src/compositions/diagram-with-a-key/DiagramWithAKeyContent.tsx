import '../shared/content.css';
import './diagram.css';
import Figure from '../../components/Figure/Figure.tsx';
import Link from '../../components/Link/Link.tsx';
import Section from '../../components/Section/Section.tsx';
import Table from '../../components/Table/Table.tsx';
import Icon from '../../Icon.tsx';
import { placed, type Place } from '../shared/sections.ts';
import { boxes, caption, drawing, sections } from './data.ts';

export default function DiagramWithAKeyContent(place: Place) {
  const rows = (
    <>
      <thead>
        <tr>
          <th scope="col">Part</th>
          <th scope="col">Job</th>
        </tr>
      </thead>
      <tbody>
        {boxes.map(({ id, name, does }) => (
          <tr key={id}>
            <th scope="row" data-short="">
              <Link href={`#${id}`} label={name} />
            </th>
            <td>{does}</td>
          </tr>
        ))}
      </tbody>
    </>
  );
  return (
    <>
      <Section {...placed(sections, 'parts-of-the-service', place)}>
        <div className="example-content">
          <p>An order goes from the website to the database through 1 part only, the Orders API.</p>
          <Figure caption={caption} openLabel="Open large" closeLabel="Close" wide>
            <Icon svg={drawing} />
          </Figure>
          <Table caption="Key of the drawing" head={['Part', 'Job']} rows={[]} rowsContent={rows} />
        </div>
      </Section>
      {boxes.map(({ id, text }) => (
        <Section key={id} {...placed(sections, id, place)}>
          <p>{text}</p>
        </Section>
      ))}
    </>
  );
}
