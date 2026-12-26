import './icons.css';
import { iconNamed } from '../../../icon-named.ts';
import KitCopy from '../../kit/KitCopy.tsx';
import { groupProblems, iconGroups } from './icon-groups.ts';
import Icon from '../../../Icon.tsx';

const problems = groupProblems();
if (problems.length > 0) throw new Error(`The Icons page: ${problems.join('; ')}`);

export default function IconSet() {
  return (
    <>
      {iconGroups.map(({ title, text, icons }) => (
        <div key={title} className="icons-group">
          <h3>{title}</h3>
          <p>{text}</p>
          <ul role="list">
            {icons.map(({ name, job }) => (
              <li key={name}>
                <span>{job}</span>
                <KitCopy value={name} label="Copy the name">
                  <Icon svg={iconNamed(name, 20) ?? ''} />
                </KitCopy>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
