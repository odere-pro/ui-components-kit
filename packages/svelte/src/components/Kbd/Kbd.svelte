<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/kbd.css';
  import { kbd, kbdProblems, keySigns, type KbdProps } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import { givenProps } from '../../given-props.ts';
  import { rootAttributes } from '../../root-attributes.ts';
  import { whileShown } from '../../while-shown.ts';
  import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.svelte';

  type Props = KbdProps & Omit<HTMLAttributes<HTMLSpanElement>, keyof KbdProps>;

  const props: Props = $props();
  const { keys, label, macKeys, macLabel, joinText, ...attributes } = $derived(
    givenProps(kbd.props, checked('Kbd', props, kbdProblems)),
  );
  const hasMac = $derived(macKeys !== undefined);
  const sets = $derived(
    macKeys === undefined
      ? [{ signs: keys, words: label, mac: undefined }]
      : [
          { signs: keys, words: label, mac: 'false' },
          { signs: macKeys, words: macLabel, mac: 'true' },
        ],
  );
  const root = $derived(
    rootAttributes(
      { class: 'ui-kbd', 'data-part': 'root', ...(hasMac ? { 'data-ui-kbd': '' } : {}) },
      attributes,
    ),
  );
</script>

<span {...root} {@attach whileShown(keySigns.bindKbd, hasMac)}>
  {#each sets as { signs, words, mac }, index (index)}<span
      data-part="keys"
      data-ui-mac={mac}
      hidden={mac === 'true'}
    >
      {#if words !== undefined}<VisuallyHidden
          text={words}
        />{/if}{#each signs as key, at (at)}{#if at > 0 && joinText !== undefined}{#if words === undefined}{' '}{/if}<span
            data-part="join"
            aria-hidden={words === undefined ? undefined : 'true'}
          >
            {joinText}
          </span>{#if words === undefined}{' '}{/if}{/if}<kbd
          data-part="sign"
          aria-hidden={words === undefined ? undefined : 'true'}
        >
          {key}
        </kbd>{/each}
    </span>{/each}
</span>
