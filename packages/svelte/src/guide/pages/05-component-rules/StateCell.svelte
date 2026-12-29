<script lang="ts">
  import Button from '../../../components/Button/Button.svelte';
  import Checkbox from '../../../components/Checkbox/Checkbox.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import Link from '../../../components/Link/Link.svelte';
  import Menu from '../../../components/Menu/Menu.svelte';
  import ProgressLog from '../../../components/ProgressLog/ProgressLog.svelte';
  import {
    doneSteps,
    menuItems,
    oneStep,
    shownAs,
    type StateName,
    type StatePart,
  } from './part-data.ts';

  type Props = {
    part: StatePart;
    state: StateName;
  };

  const { part, state }: Props = $props();
  const isLive = $derived(state === 'Default');
  const disabled = $derived(state === 'Disabled');
  const name = $derived(`state-${part}-${state}`);
  const invalid = $derived(
    state === 'Invalid' ? { invalidLabel: 'Invalid.', message: 'Write a full address.' } : {},
  );
  const entries = $derived(menuItems.map((item) => ({ ...item, disabled })));
</script>

<div class="rules-state">
  <span>{isLive ? 'Default, try it' : state}</span>
  <div data-part-name={part} data-show={shownAs[state]} inert={!isLive}>
    {#if part === 'seal'}<Button
        label="Save"
        sendingLabel="Saving"
        sending={state === 'Sending'}
        seal
        {disabled}
      />{:else if part === 'quiet'}<Button
        label="Cancel"
        {disabled}
      />{:else if part === 'chip'}<Button
        label="Errors"
        variant="chip"
        pressed={state === 'On'}
        {disabled}
      />{:else if part === 'link'}<Link
        href="#states"
        label="Weekly report"
      />{:else if part === 'field'}<Field
        label="Email"
        {name}
        value="anna"
        {disabled}
        {...invalid}
      />{:else if part === 'checkbox'}<Checkbox
        label="Send it"
        {name}
        checked={state === 'Checked'}
        {disabled}
      />{:else if part === 'entry'}<Menu
        label="More"
        items={entries}
      />{:else if part === 'row'}<ProgressLog
        {...oneStep}
        label={`Log, ${state}`}
        steps={doneSteps}
      />{/if}
  </div>
</div>
