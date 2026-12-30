<script lang="ts">
  import { add16, mic16 } from '@odere-pro/ui-components-kit-icons';
  import AgentAura from '../../AgentAura/AgentAura.svelte';
  import Button from '../../Button/Button.svelte';
  import Menu from '../../Menu/Menu.svelte';
  import Composer from '../Composer.svelte';
  import { add, listens, talk } from './talk.ts';
</script>

<div data-story-page style="padding: 34px">
  <Composer {...talk}>
    {#snippet buttonsContent()}
      <Menu {...add} iconAlone>
        {#snippet icon()}{@html add16}{/snippet}
      </Menu>
      <AgentAura stateLabel={listens} working>
        <Button label="Speak" iconAlone value="stop">{@html mic16}</Button>
      </AgentAura>
    {/snippet}
  </Composer>
</div>
