<script lang="ts">
  import './colour.css';
  import { whileShown } from '../../../while-shown.ts';
  import KitSwatch from '../../kit/KitSwatch.svelte';
  import BothModes from './BothModes.svelte';
  import { series } from './colours.ts';
  import { bindInkNames } from './ink-names.ts';
</script>

<div class="kit-swatches" {@attach whileShown(bindInkNames)}>
  {#each series as { colour, name } (colour)}<div class="colour-swatch">
      <KitSwatch {colour} {name} />
      <BothModes {colour} />
      <p data-ink-name={colour} hidden></p>
    </div>{/each}
</div>
<p>
  A series colour is for a bar, a line or a dot, not for text. Name each series in words next to the
  chart, so that nobody needs the colour to understand it.
</p>
