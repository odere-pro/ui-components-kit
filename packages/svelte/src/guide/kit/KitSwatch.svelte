<script lang="ts">
  import './swatch.css';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindKitTool } from './bind.ts';
  import KitCopy from './KitCopy.svelte';
  import { cssVariable, pathOf } from './tokens.ts';

  type Props = { colour: string; name?: string; note?: string; small?: boolean };

  const { colour, name: givenName, note, small = false }: Props = $props();
  const words = $derived(
    pathOf(colour)
      .replace(/^color\./, '')
      .replaceAll(/[.-]/g, ' '),
  );
  const name = $derived(givenName ?? `${words.charAt(0).toUpperCase()}${words.slice(1)}`);
  const variable = $derived(cssVariable(colour));
</script>

<span
  class="kit-swatch"
  data-kit-swatch={colour}
  data-small={small ? '' : undefined}
  {@attach whileShown(bindKitTool, colour)}
>
  <span class="kit-swatch-ground" style={`--kit-fill: ${variable}`} data-kit-code>
    <button
      type="button"
      data-label=""
      data-done="Copied"
      data-error="Select the text"
      data-error-label="Error"
      hidden
    >
      {#if small}<VisuallyHidden text={`${name} `} />{:else}<span>{name}</span>{/if}<span
        data-ui-copy-label
      ></span><VisuallyHidden text=" Copy the code" />
    </button><span data-ui-copy-live aria-live="polite"><VisuallyHidden text="" /></span>
  </span>{#if !small}<KitCopy
      value={variable}
      label="Copy the CSS variable"
    />{/if}{#if note !== undefined}<span data-note>{note}</span>{/if}
</span>
