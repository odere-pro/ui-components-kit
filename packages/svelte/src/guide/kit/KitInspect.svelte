<script lang="ts">
  import './inspect.css';
  import type { Snippet } from 'svelte';
  import Checkbox from '../../components/Checkbox/Checkbox.svelte';
  import Select from '../../components/Select/Select.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindKitTool } from './bind.ts';

  type Props = { label: string; children: Snippet };

  const { label, children }: Props = $props();
</script>

<div
  class="kit-inspect"
  role="group"
  aria-label={`Inspect: ${label}`}
  data-kit-inspect
  data-on="true"
  {@attach whileShown(bindKitTool)}
>
  <div class="kit-inspect-bar">
    <div data-kit-switch><Checkbox label="Inspect" name="inspect" checked /></div>
    <p>Point at a piece, press Tab to go to a control, or choose a piece in the list.</p>
  </div>
  <div class="kit-inspect-view">
    <div class="kit-inspect-stage">
      <div data-kit-part>{@render children()}</div>
      <div data-kit-layer aria-hidden="true"></div>
    </div>
    <div class="kit-inspect-panel">
      <div data-kit-choice>
        <Select label="Piece" name="piece" options={[{ value: '0', label }]} />
      </div>
      <dl data-kit-facts></dl>
    </div>
  </div>
</div>
