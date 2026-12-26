import './principles.css';
import Link from '../../../components/Link/Link.tsx';
import { pages } from './questions.ts';

export default function Questions() {
  return (
    <ul className="principles-questions" role="list">
      {pages.map(({ title, href, questions }) => (
        <li key={href}>
          <Link href={href} label={title} data-page-link target="_top" />
          <ul role="list">
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
