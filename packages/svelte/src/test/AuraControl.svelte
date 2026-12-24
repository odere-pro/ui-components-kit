<script lang="ts">
  import AgentAura from '../components/AgentAura/AgentAura.svelte';
  import Button from '../components/Button/Button.svelte';
  import ButtonGroup from '../components/ButtonGroup/ButtonGroup.svelte';
  import { whileShown } from '../while-shown.ts';
  import AuraControlPart from './AuraControlPart.svelte';
  import { bindAuraControl } from './aura-control.ts';
  import { auraControls, type AuraControlName } from './aura-controls.ts';

  type Props = { control: AuraControlName };

  const { control }: Props = $props();
  const { state, disables } = $derived(auraControls[control]);
  const places = $derived(disables ? ['enabled', 'disabled'] : ['enabled']);
</script>

<div
  class="aura-control"
  data-aura-control={control}
  data-state={state}
  {@attach whileShown(bindAuraControl)}
>
  <div data-switches>
    <ButtonGroup label="State of the control">
      <Button label="Agent works" value="working" pressed /><Button
        label="Focus"
        value="focus"
        pressed={false}
      />{#if disables}<Button label="Disabled" value="disabled" pressed={false} />{/if}
    </ButtonGroup>
  </div>
  {#each places as place (place)}<div data-place={place} hidden={place === 'disabled'}>
      {#if control === 'Composer'}<AuraControlPart {control} />{:else}<AgentAura
          stateLabel={state}
          working
        >
          <AuraControlPart {control} disabled={place === 'disabled'} />
        </AgentAura>{/if}
    </div>{/each}
  {#if control !== 'Composer'}<p data-words>{state}</p>{/if}
</div>

<style>
  .aura-control {
    display: grid;
    gap: var(--ui-space-6);
    max-inline-size: 400px;
    padding: var(--ui-space-5);
  }

  .aura-control > [data-words] {
    margin: 0;
    color: var(--ui-color-muted);
  }
</style>
