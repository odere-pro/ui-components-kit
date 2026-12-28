<script lang="ts">
  import '../shared/example.css';
  import { person16 } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '../../components/AppNav/AppNav.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Frame from '../../components/Frame/Frame.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Menu from '../../components/Menu/Menu.svelte';
  import Section from '../../components/Section/Section.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindAccountMenu } from './account-menu.ts';
  import { entries, links, pages } from './data.ts';
</script>

<div data-example="account-menu" {@attach whileShown(bindAccountMenu)}>
  <Frame leftLabel="Pages" skipLabel="Skip to the content">
    {#snippet top()}
      <AppNav label="Pages" appName="Store orders" menuLabel="List of pages" items={links}>
        {#snippet end()}
          <Menu label="Account" items={entries}>{#snippet icon()}{@html person16}{/snippet}</Menu>
        {/snippet}
      </AppNav>
      <Kicker text="Store orders" data-app-name hidden />
    {/snippet}
    {#each pages as { id, title, text, back }, index (id)}
      <Section id={`page-${id}`} {title} data-page={id} hidden={index > 0}>
        <div class="example-stack">
          <p class="example-text">{text}</p>
          {#if back !== undefined}<Button label={back} value="orders" />{/if}
        </div>
      </Section>
    {/each}
  </Frame>
</div>
