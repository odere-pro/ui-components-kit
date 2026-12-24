<script lang="ts">
  import '../../compositions/shared/example.css';
  import './store-app.css';
  import type { Snippet } from 'svelte';
  import AppNav from '../../components/AppNav/AppNav.svelte';
  import Frame from '../../components/Frame/Frame.svelte';
  import PageTitle from '../../components/PageTitle/PageTitle.svelte';
  import type { Bind } from '../../compositions/shared/bind-example.ts';
  import { whileShown } from '../../while-shown.ts';
  import { pagesFor, type Screen } from './app.ts';
  import { bindScreen } from './bind-screen.ts';

  type Props = {
    name: string;
    current: Screen;
    title: string;
    lead: string;
    bind: Bind;
    children: Snippet;
    overlays?: Snippet;
  };

  const { name, current, title, lead, bind, children, overlays }: Props = $props();
</script>

<div data-example={name} {@attach whileShown(bindScreen(bind))}>
  <Frame leftLabel="Navigation" skipLabel="Skip to the content">
    {#snippet left()}
      <AppNav
        label="Pages"
        appName="Store orders"
        menuLabel="List of pages"
        items={pagesFor(current)}
      />
    {/snippet}
    {#snippet header()}<PageTitle {title} {lead} />{/snippet}
    <div class="store-app">{@render children()}</div>
  </Frame>
  {@render overlays?.()}
</div>
