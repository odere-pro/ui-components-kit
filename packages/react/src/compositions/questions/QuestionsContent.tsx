import '../shared/content.css';
import './questions.css';
import FilterBar from '../../components/FilterBar/FilterBar.tsx';
import Link from '../../components/Link/Link.tsx';
import Section from '../../components/Section/Section.tsx';
import type { Place } from '../shared/sections.ts';
import { filterBar, numberOfQuestion, questions } from './data.ts';

type Props = Pick<Place, 'level'>;

export default function QuestionsContent({ level = 2 }: Props) {
  return (
    <div className="example-content">
      <FilterBar {...filterBar} />
      <ul id={filterBar.list} className="questions" role="list" aria-label="Questions">
        {questions.map(({ id, title, readers, answer, source }, index) => (
          <li key={id} data-values={readers.join(' ')}>
            <Section
              id={id}
              title={title}
              level={level}
              number={numberOfQuestion(index)}
              linkLabel={`Link to question ${numberOfQuestion(index)}`}
            >
              <p>{answer}</p>
              <p className="questions-source">
                Source: <Link {...source} external externalHint="(opens in a new tab)" />
              </p>
            </Section>
          </li>
        ))}
      </ul>
    </div>
  );
}
