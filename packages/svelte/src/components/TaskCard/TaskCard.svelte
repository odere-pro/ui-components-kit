<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/task-card.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    partId,
    taskCard,
    taskCardFiles,
    taskCardProblems,
    taskReview,
    type TaskCardProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { bot16, branch16, chevronRight16, document16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import AgentState from '../AgentState/AgentState.svelte';
  import Button from '../Button/Button.svelte';

  type Props = TaskCardProps &
    EventProps<'TaskCard'> &
    Omit<HTMLAttributes<HTMLElement>, keyof TaskCardProps>;

  const uid = $props.id();
  const props: Props = $props();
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
  } = $derived(givenProps(taskCard.props, checked('TaskCard', props, taskCardProblems)));
  const files = $derived(taskCardFiles({ filesChanged, texts }));
  const heading = partId('task-card', 'heading', uid);
  const root = $derived(
    rootAttributes(
      { class: 'ui-task-card', 'data-ui-task-card': '', 'aria-labelledby': heading },
      attributes,
    ),
  );
</script>

<article {...root} {@attach whileShown(taskReview.bindTaskCard)}>
  <header>
    <AgentState {state} label={stateLabel} />{' '}<span>
      <span class="ui-visually-hidden">{texts.age}{' '}</span>{age}
    </span>
  </header>
  <h3 id={heading}>{title}</h3>
  <dl>
    {#if agent !== undefined}
      <div>
        <dt class="ui-visually-hidden">{texts.agent}</dt>
        <dd>{@html bot16}<span>{agent}</span></dd>
      </div>
    {/if}
    <div>
      <dt class="ui-visually-hidden">{texts.branch}</dt>
      <dd>{@html branch16}<code>{branch}</code></dd>
    </div>
    <div>
      <dt class="ui-visually-hidden">{texts.diffSize}</dt>
      <dd>
        {@html document16}<span>
          <span aria-hidden="true">+</span><span class="ui-visually-hidden">
            {texts.added}{' '}
          </span>{added}{' '}<span aria-hidden="true">−</span><span class="ui-visually-hidden">
            {texts.removed}{' '}
          </span>{removed}{files === undefined ? '' : ` ${files}`}
        </span>
      </dd>
    </div>
  </dl>
  <Button label={openLabel} value="review" describedBy={heading} hidden>
    {@html chevronRight16}
  </Button>
</article>
