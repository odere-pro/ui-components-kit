<script lang="ts">
  import AgentAura from '../components/AgentAura/AgentAura.svelte';
  import Button from '../components/Button/Button.svelte';

  type Props = {
    stateLabel: string;
    working?: boolean;
    content?: 'none' | 'text' | 'seal' | 'button';
  };

  const { content = 'button', ...props }: Props = $props();
</script>

<AgentAura {...props}>
  {#if content === 'text'}<p>Draft</p>{:else if content === 'seal'}<Button
      label="Send"
      seal
    />{:else if content === 'button'}<Button label="Save" />{/if}
</AgentAura>
