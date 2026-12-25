<script lang="ts">
  import './account-menu.css';
  import { person16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../../components/Button/Button.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Menu from '../../components/Menu/Menu.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Example from '../shared/Example.svelte';
  import { bindAccountMenu } from './account-menu.ts';
  import { entries, pages } from './data.ts';
</script>

<Example name="account-menu" bind={bindAccountMenu}>
  {#snippet bar()}
    <header class="account-menu-bar">
      <Kicker text="Store orders" class="account-menu-name" />
      <Menu label="Account" items={entries}>{#snippet icon()}{@html person16}{/snippet}</Menu>
    </header>
  {/snippet}
  {#each pages as { id, title, text }, index (id)}
    <Section id={`page-${id}`} {title} data-page={id} hidden={index > 0}>
      <div class="example-stack">
        <p class="example-text">{text}</p>
        {#if index > 0}
          <Button
            label={id === 'sign-out' ? 'Sign in again' : 'Back to the orders'}
            value="orders"
          />
        {/if}
      </div>
    </Section>
  {/each}
</Example>
