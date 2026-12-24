<script lang="ts">
  import './rules.css';
  import Badge from '../../../components/Badge/Badge.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Checkbox from '../../../components/Checkbox/Checkbox.svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import { checkCorner, cornerVariable } from './part-data.ts';

  const label = 'Copy the corner';
</script>

<KitSection
  id="corners"
  title="Corners"
  text="A larger component has a larger corner radius. There are 5 sizes."
>
  <div class="rules-grid" data-corners>
    <div>
      <div><Checkbox label="Send it" name="corner-send" checked /></div>
      <h3>Check box, <KitValue size="space.1" /></h3>
      <p>Only the check box.</p>
      <KitCopy value={checkCorner} {label} />
    </div>
    <div>
      <div><Badge label="Done" tone="pass" /></div>
      <h3>Small, <KitValue size="radius.small" /></h3>
      <p>Badge, Tooltip, the focus ring of a Link.</p>
      <KitCopy value={cornerVariable('small')} {label} />
    </div>
    <div>
      <div><Button label="Save" /></div>
      <h3>Control, <KitValue size="radius.control" /></h3>
      <p>Button, field, menu entry, block of code.</p>
      <KitCopy value={cornerVariable('control')} {label} />
    </div>
    <div>
      <div><Card title="Weekly report" /></div>
      <h3>Large, <KitValue size="radius.large" /></h3>
      <p>Card, large button, picture, Menu, Popover, Toast, message of the user.</p>
      <KitCopy value={cornerVariable('large')} {label} />
    </div>
    <div>
      <div><div class="rules-window">Delete the report?</div></div>
      <h3>Dialog, <KitValue size="radius.dialog" /></h3>
      <p>Only the Dialog.</p>
      <KitCopy value={cornerVariable('dialog')} {label} />
    </div>
  </div>
  <p>
    These are square: tables and their rows, the bars of a chart, dividing lines, the page and its
    side column.
  </p>
  <KitRule
    title="Do not make a pill"
    text="A pill is a button with fully round ends. No component has that form, so a pill looks like it comes from another app."
    use="The corner of a control."
    avoid="Fully round ends."
  >
    {#snippet useExample()}
      <Button label="Save the report" inert />
    {/snippet}
    {#snippet avoidExample()}
      <div class="rules-pill" inert><Button label="Save the report" /></div>
    {/snippet}
  </KitRule>
</KitSection>
