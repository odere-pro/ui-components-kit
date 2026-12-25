<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import '@odere-pro/ui-components-kit-css/components/agent-line.css';
  import '@odere-pro/ui-components-kit-css/components/change-preview.css';
  import {
    changePreview,
    changePreviewProblems,
    changePreviewState,
    partId,
    previewDecisions,
    type ChangePreviewProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
  import { tick, untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { hasFocus, tell } from '../../focus.ts';
  import { roundOf } from '../../new-change.svelte.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import DiffCode from '../../diff/DiffCode.svelte';
  import { whileShown } from '../../while-shown.ts';
  import AgentLine from '../AgentLine/AgentLine.svelte';
  import Button from '../Button/Button.svelte';

  type Props = ChangePreviewProps &
    EventProps<'ChangePreview'> &
    Omit<HTMLAttributes<HTMLElement>, keyof ChangePreviewProps>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    agentLine,
    title,
    file,
    lines,
    applyLabel,
    discardLabel,
    decision,
    acceptedText,
    rejectedText,
    removedText,
    addedText,
    ...attributes
  } = $derived(
    givenProps(changePreview.props, checked('ChangePreview', props, changePreviewProblems)),
  );
  const heading = partId('change-preview', 'heading', uid);
  const signs = { same: '', added: '+ ', removed: '- ' } as const;
  const agentState = $derived(changePreviewState(decision));
  const spoken = $derived({ same: '', added: addedText, removed: removedText });
  const word = $derived({ accepted: acceptedText, rejected: rejectedText });
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-change-preview',
        'data-ui-change-preview': '',
        'aria-labelledby': heading,
        'data-ui-accepted': acceptedText,
        'data-ui-rejected': rejectedText,
        'data-ui-done': agentLine?.stateLabels.done,
        'data-decision': decision,
      },
      attributes,
    ),
  );
  let element: HTMLElement | undefined = $state.raw();
  let last = untrack(() => decision);
  $effect.pre(() => {
    const [before, now] = [last, decision];
    last = now;
    const root = untrack(() => element);
    if (!root || now === undefined || now === before || root.dataset.decision === now) return;
    const held = hasFocus(root.querySelector(':scope > [data-ui-actions]'));
    const text = untrack(() => word[now]);
    void tick().then(() => {
      if (held) root.querySelector<HTMLElement>(':scope > header > h3')?.focus();
      tell(root, text);
    });
  });
  const round = roundOf({
    change: () => JSON.stringify([title, file, lines]),
    root: () => element,
    isDecidedByUser: ({ dataset }) => decision === undefined && dataset.decision !== undefined,
  });
  let open = {};
  const lastOpen = $derived.by(() => {
    if (decision === undefined) open = {};
    return open;
  });
</script>

{#key round.count}<section
    {...root}
    bind:this={element}
    {@attach whileShown(previewDecisions.bindChangePreview, lastOpen)}
  >
    {#if agentLine !== undefined}{#key decision}<AgentLine
          label={agentLine.label}
          state={agentState}
          stateLabel={agentLine.stateLabels[agentState]}
          {...agentLine.time === undefined ? {} : { time: agentLine.time }}
        />{/key}{/if}
    <header>
      <h3 id={heading} tabindex="-1">{title}</h3>
      {#if file !== undefined}<p><code>{file}</code></p>{/if}
    </header>
    <ol role="list">
      {#each lines as line, i (i)}<li data-change={line.change}>
          <span aria-hidden="true">{signs[line.change]}</span>{#if line.change !== 'same'}<span
              class="ui-visually-hidden"
            >
              {spoken[line.change]}
            </span>{/if}<DiffCode text={line.text} />
        </li>{/each}
    </ol>
    {#if decision === undefined}<div data-ui-actions hidden>
        <Button label={applyLabel} value="apply" seal describedBy={heading}>
          {@html checkmark16}
        </Button><Button label={discardLabel} value="discard" describedBy={heading} />
      </div>{/if}
    {#key decision}<p data-ui-word hidden={decision === undefined}>
        {decision && word[decision]}
      </p>{/key}
    <p class="ui-visually-hidden" role="status" data-ui-status></p>
  </section>{/key}
