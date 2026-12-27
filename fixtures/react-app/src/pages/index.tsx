import * as core from '@odere-pro/ui-components-kit-core';
import * as css from '@odere-pro/ui-components-kit-css';
import * as icons from '@odere-pro/ui-components-kit-icons';
import * as markdown from '@odere-pro/ui-components-kit-markdown';
import * as react from '@odere-pro/ui-components-kit-react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import { names } from '../lib/samples.ts';

export default function Home() {
  return (
    <>
      <ul>
        {Object.entries({ core, css, icons, markdown, react }).map(([name, entry]) => (
          <li key={name} data-package={name}>
            {Object.keys(entry).length}
          </li>
        ))}
      </ul>
      <Button label="Save" seal>
        <Icon svg={icons.delete16} />
      </Button>
      <ul>
        {names.map((name) => (
          <li key={name}>
            <a href={`/first/${name}/`}>{name}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
