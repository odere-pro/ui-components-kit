<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/composer.css';
  import {
    compose,
    composer,
    composerProblems,
    type ComposerProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import { arrowUp16, attach16, sparkle16, stop16 } from '@odere-pro/ui-components-kit-icons';
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import type { EventProps } from '../../events.ts';
  import { whileShown } from '../../while-shown.ts';
  import Button from '../Button/Button.svelte';

  type Props = ComposerProps &
    EventProps<'Composer'> &
    Omit<HTMLFormAttributes, keyof ComposerProps>;

  const props: Props = $props();
  const { label, placeholder, sendLabel, stopLabel, attachLabel, working, ...attributes } =
    $derived(givenProps(composer.props, checked('Composer', props, composerProblems)));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-composer',
        'data-part': 'root',
        'data-ui-composer': '',
        'data-ui-aura': '',
        'data-working': working === undefined ? undefined : '',
      },
      attributes,
    ),
  );
</script>

<form
  {...root}
  {@attach whileShown(compose.bindComposer, [attachLabel, stopLabel])}
  {@attach (shown) => compose.setWorking(shown, working)}
>
  <p data-part="working-text" role="status" data-ui-working>
    {@html sparkle16}<span>{working}</span>
  </p>
  <div data-part="box">
    {#if attachLabel !== undefined}<Button label={attachLabel} value="attach" iconAlone hidden>
        {@html attach16}
      </Button>{/if}<textarea data-part="control" rows="1" aria-label={label} {placeholder}
    ></textarea>{#if stopLabel !== undefined}<Button
        label={stopLabel}
        value="stop"
        iconAlone
        hidden
      >
        {@html stop16}
      </Button>{/if}<Button label={sendLabel} value="send" iconAlone hidden>
      {@html arrowUp16}
    </Button>
  </div>
</form>
