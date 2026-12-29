import List from '../../components/List/List.tsx';
import Section from '../../components/Section/Section.tsx';
import StatTiles from '../../components/StatTiles/StatTiles.tsx';
import { placed, type Place } from '../../compositions/shared/sections.ts';
import { jobs, sections, tiles } from './about.ts';

export default function AboutContent(place: Place) {
  return (
    <>
      <Section {...placed(sections, 'jobs', place)}>
        <div className="example-content">
          <p>Store orders is the service that each store uses to send its orders. It has 3 jobs:</p>
          <List items={jobs} />
        </div>
      </Section>
      <Section {...placed(sections, 'last-run', place)}>
        <div className="example-content">
          <p>The run used test data only. No order in it belongs to a real person.</p>
          <StatTiles tiles={tiles} />
        </div>
      </Section>
    </>
  );
}
