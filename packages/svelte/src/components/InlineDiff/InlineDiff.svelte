<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/inline-diff.css';
  import '@odere-pro/ui-components-kit-css/components/visually-hidden.css';
  import {
    diffDecisions,
    inlineDiff,
    inlineDiffProblems,
    partId,
    type InlineDiffProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { checkmark16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
  import { tick, untrack } from 'svelte';
  import { SvelteMap } from 'svelte/reactivity';
  import type { HTMLAttributes } from 'svelte/elements';
  import { hasFocus, tell } from '../../focus.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import DiffCode from '../../diff/DiffCode.svelte';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Props = InlineDiffProps &
    EventProps<'InlineDiff'> &
    Omit<HTMLAttributes<HTMLDivElement>, keyof InlineDiffProps>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    file,
    hunks,
    reviewedBefore = 0,
    texts,
    ...attributes
  } = $derived(givenProps(inlineDiff.props, checked('InlineDiff', props, inlineDiffProblems)));
  const base = partId('inline-diff', 'hunk', uid);
  const signs = { same: '', added: '+ ', removed: '- ' } as const;
  const reviewed = $derived(hunks.filter((hunk) => hunk.decision !== undefined).length);
  const countOf = (decided: number) =>
    texts.count === undefined
      ? undefined
      : diffDecisions.countText(
          texts.count,
          reviewedBefore + decided,
          reviewedBefore + hunks.length,
        );
  const count = $derived(countOf(reviewed));
  const counted = $derived(count !== undefined);
  const wordOf = $derived({ accepted: texts.accepted, rejected: texts.rejected });
  const spoken = $derived({ same: '', added: texts.added, removed: texts.removed });
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-inline-diff',
        'data-ui-inline-diff': '',
        'data-accepted': texts.accepted,
        'data-rejected': texts.rejected,
        'data-all-accepted': texts.allAccepted,
        'data-undone': texts.undone,
        'data-count': texts.count,
        'data-reviewed-before': counted ? reviewedBefore || undefined : undefined,
      },
      attributes,
    ),
  );
  let element: HTMLElement | undefined = $state.raw();
  const partsOf = (from: HTMLElement) => [
    ...from.querySelectorAll<HTMLElement>(':scope > [data-ui-hunk]'),
  ];
  const decisionsOf = () => new Map(hunks.map(({ id, decision }) => [id, decision]));
  let last = untrack(decisionsOf);
  const focusOn = (id: string) => {
    const part = [...(element?.children ?? [])].find(
      (child) => child instanceof HTMLElement && child.dataset.id === id,
    );
    const button = [...(part?.querySelectorAll('button') ?? [])].find((own) =>
      own.checkVisibility(),
    );
    (button ?? (part as HTMLElement | undefined))?.focus();
  };
  const linesOf = () => new Map(hunks.map(({ id, lines }) => [id, JSON.stringify([file, lines])]));
  const rounds = new SvelteMap<string, number>();
  let lastLines = untrack(linesOf);
  $effect.pre(() => {
    const before = lastLines;
    lastLines = linesOf();
    untrack(() => {
      if (!element) return;
      const parts = partsOf(element);
      const old = hunks.flatMap(({ id, decision }) => {
        const part = parts.find(({ dataset }) => dataset.id === id);
        const isNew = before.has(id) && before.get(id) !== lastLines.get(id);
        const isDecidedByUser = decision === last.get(id) && part?.dataset.decision !== decision;
        return part && isNew && isDecidedByUser ? [{ id, part }] : [];
      });
      if (old.length === 0) return;
      const held = old.find(({ part }) => hasFocus(part))?.id;
      for (const { id } of old) rounds.set(id, (rounds.get(id) ?? 0) + 1);
      tell(element, '');
      if (held !== undefined) void tick().then(() => focusOn(held));
    });
  });
  $effect.pre(() => {
    const before = last;
    last = decisionsOf();
    const root = untrack(() => element);
    if (!root) return;
    const parts = partsOf(root);
    const changed = hunks.flatMap(({ id, decision }) => {
      const part = parts.find(({ dataset }) => dataset.id === id);
      const isNew = before.has(id) && before.get(id) !== decision;
      return part && isNew && part.dataset.decision !== decision ? [{ part, decision }] : [];
    });
    const [first] = changed;
    if (first === undefined) return;
    const foot = root.querySelector(':scope > div:not([data-ui-hunk])');
    const target =
      changed.find(({ part }) => hasFocus(part)) ?? (hasFocus(foot) ? first : undefined);
    const text = untrack(() => {
      if (first.decision === undefined) return texts.undone;
      if (changed.length === 1) return wordOf[first.decision];
      return changed.every(({ decision }) => decision === 'accepted')
        ? texts.allAccepted
        : undefined;
    });
    void tick().then(() => {
      const value = target?.decision === undefined ? 'accept' : 'undo';
      target?.part.querySelector<HTMLElement>(`button[data-value="${value}"]`)?.focus();
      const decided = partsOf(root).filter(({ dataset }) => dataset.decision !== undefined);
      tell(root, [text, countOf(decided.length)].filter(Boolean).join('. '));
    });
  });
  $effect.pre(() => {
    const now = hunks.map(({ id }) => id);
    untrack(() => {
      const parts = element ? partsOf(element) : [];
      const place = parts.findIndex(hasFocus);
      const held = parts[place]?.dataset.id;
      if (held === undefined || now.includes(held)) return;
      const next = now[Math.min(place, now.length - 1)];
      if (next !== undefined) void tick().then(() => focusOn(next));
    });
  });
</script>

<div {...root} bind:this={element} {@attach whileShown(diffDecisions.bindInlineDiff)}>
  {#each hunks as hunk, index (`${rounds.get(hunk.id) ?? 0} ${hunk.id}`)}
    <div data-ui-hunk data-id={hunk.id} data-decision={hunk.decision} tabindex="-1">
      <div>
        {#if index === 0}<p><code>{file}</code></p>{/if}
        {#key hunk.decision}<span
            data-ui-word
            id={`${base}-${index}-word`}
            hidden={hunk.decision === undefined}
          >
            {hunk.decision === undefined ? '' : wordOf[hunk.decision]}
          </span>{/key}
        <div data-ui-actions hidden>
          <div data-ui-pending hidden={hunk.decision !== undefined}>
            <Button label={texts.accept} value="accept" describedBy={`${base}-${index}`}>
              {@html checkmark16}
            </Button><Button label={texts.reject} value="reject" describedBy={`${base}-${index}`}>
              {@html dismiss16}
            </Button>
          </div>
          <div data-ui-decided hidden={hunk.decision === undefined}>
            <Button
              label={texts.undo}
              value="undo"
              describedBy={`${base}-${index}-word ${base}-${index}`}
            />
          </div>
        </div>
      </div>
      <ol id={`${base}-${index}`} role="list">
        {#each hunk.lines as line, i (i)}<li data-change={line.change}>
            <span aria-hidden="true">{signs[line.change]}</span>{#if line.change !== 'same'}<span
                class="ui-visually-hidden"
              >
                {spoken[line.change]}
              </span>{/if}<DiffCode text={line.text} />
          </li>{/each}
      </ol>
    </div>
  {/each}
  <div
    data-ui-foot={counted ? '' : undefined}
    data-ui-actions={counted ? undefined : ''}
    hidden={!counted}
  >
    {#if counted}{#key count}<span data-ui-count>{count}</span>{/key}{/if}
    <div data-ui-actions hidden>
      <Button label={texts.acceptAll} value="acceptAll" seal disabled={reviewed === hunks.length}>
        {@html checkmark16}
      </Button>
    </div>
  </div>
  <p class="ui-visually-hidden" role="status" data-ui-status></p>
</div>
