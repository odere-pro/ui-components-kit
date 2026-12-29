'use client';

import '@odere-pro/ui-components-kit-css/components/task-card.css';
import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
import { useId, type ComponentProps } from 'react';
import {
  givenProps,
  partId,
  rootAttributes,
  taskCard,
  taskCardEvents,
  taskCardFiles,
  taskCardProblems,
  taskReview,
  type TaskCardProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { bot16, branch16, chevronRight16, document16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import AgentState from '../AgentState/AgentState.tsx';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'TaskCard'>;
export type TaskCardProps = Own & Omit<ComponentProps<'article'>, keyof Own | 'children'>;

export default function TaskCard({ ref: page, ...props }: TaskCardProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(taskCardEvents, props);
  const {
    title,
    state,
    stateLabel,
    age,
    agent,
    branch,
    added,
    removed,
    filesChanged,
    openLabel,
    texts,
    ...attributes
  } = givenProps(taskCard.props, checked('TaskCard', others, taskCardProblems));
  useEvents(root, listeners);
  useShown(root, taskReview.bindTaskCard);
  const files = taskCardFiles({ filesChanged, texts });
  const heading = partId('task-card', 'heading', uid);
  const own = { className: 'ui-task-card', 'data-ui-task-card': '', 'aria-labelledby': heading };
  return (
    <article {...rootAttributes(own, attributes)} ref={ref}>
      <header>
        <AgentState state={state} label={stateLabel} />{' '}
        <span>
          <span className="ui-visually-hidden">{`${texts.age} `}</span>
          {age}
        </span>
      </header>
      <h3 id={heading}>{title}</h3>
      <dl>
        {agent !== undefined && (
          <div>
            <dt className="ui-visually-hidden">{texts.agent}</dt>
            <dd>
              <Icon svg={bot16} />
              <span>{agent}</span>
            </dd>
          </div>
        )}
        <div>
          <dt className="ui-visually-hidden">{texts.branch}</dt>
          <dd>
            <Icon svg={branch16} />
            <code>{branch}</code>
          </dd>
        </div>
        <div>
          <dt className="ui-visually-hidden">{texts.diffSize}</dt>
          <dd>
            <Icon svg={document16} />
            <span>
              <span aria-hidden="true">+</span>
              <span className="ui-visually-hidden">{`${texts.added} `}</span>
              {`${String(added)} `}
              <span aria-hidden="true">−</span>
              <span className="ui-visually-hidden">{`${texts.removed} `}</span>
              {files === undefined ? removed : `${String(removed)} ${files}`}
            </span>
          </dd>
        </div>
      </dl>
      <Button label={openLabel} value="review" describedBy={heading} hidden>
        <Icon svg={chevronRight16} />
      </Button>
    </article>
  );
}
