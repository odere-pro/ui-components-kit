<script lang="ts">
  import './colour.css';
  import Button from '../../../components/Button/Button.svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import Swatches from './Swatches.svelte';
  import { seal } from './colours.ts';
</script>

<Swatches list={seal} />
<p>
  Click a colour to copy its code. Click the button under it to copy the CSS variable. Use the
  variable in your own CSS: it changes with the theme and the mode, and the code does not. The line
  under each colour gives its light and its dark code. To see this page in the dark mode, or in the
  second theme, use the 2 menus in the toolbar of Storybook.
</p>
<p>You need no colour for a button. The prop <code>seal</code> makes the main one:</p>
<KitCopy value={'<Button label="Apply" seal />'} label="Copy the code" />
<KitRule
  title="1 seal button on each page"
  text="The seal answers the question: what do I do next? An open dialog can have 1 more, because it covers the page."
  use="The main action has the seal. The other actions are quiet buttons."
  avoid="3 seal buttons. The user must read each one to find the main action."
>
  {#snippet useExample()}
    <div class="colour-row">
      <Button label="Open the log" inert /><Button label="Discard" inert /><Button
        label="Apply"
        seal
        inert
      />
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="colour-row">
      <Button label="Open the log" seal inert /><Button label="Discard" seal inert /><Button
        label="Apply"
        seal
        inert
      />
    </div>
  {/snippet}
</KitRule>
