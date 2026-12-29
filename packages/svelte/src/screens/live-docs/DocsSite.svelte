<script lang="ts">
  import '../../compositions/shared/content.css';
  import '../../compositions/shared/example.css';
  import './live-docs.css';
  import type { Snippet } from 'svelte';
  import Button from '../../components/Button/Button.svelte';
  import Frame from '../../components/Frame/Frame.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import ModeSwitch from '../../components/ModeSwitch/ModeSwitch.svelte';
  import PageFoot from '../../components/PageFoot/PageFoot.svelte';
  import SearchDialog from '../../components/SearchDialog/SearchDialog.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { bindLiveDocs } from './live-docs.ts';
  import { pageFoot, searchFor, searchId } from './page.ts';

  type Props = {
    isHome: boolean;
    nav: Snippet;
    children: Snippet;
    outline: Snippet;
    foot?: Snippet;
    header?: Snippet;
  };

  const { isHome, nav, children, outline, foot, header }: Props = $props();
  const opener = { 'data-ui-search-open': searchId, 'aria-haspopup': 'dialog' } as const;
</script>

<div data-example="live-docs" {@attach whileShown(bindLiveDocs)}>
  <Frame
    leftLabel="Site"
    rightLabel="On this page"
    skipLabel="Skip to the content"
    sideControls
    rightWideOnly
    {...header === undefined ? {} : { header }}
  >
    {#snippet left()}
      <div class="live-docs-side">
        <Kicker text="Store orders docs" class="live-docs-name" />
        <Button label="Search" class="live-docs-search" {...opener} />
        {@render nav()}
        <div class="live-docs-foot">
          {@render foot?.()}
          <ModeSwitch label="Dark mode" />
        </div>
      </div>
    {/snippet}
    <div class="live-docs">
      <Button label="Search the docs" class="live-docs-search-again" {...opener} />
      <SearchDialog id={searchId} {...searchFor(isHome)} />
      {@render children()}
      <PageFoot {...pageFoot} />
    </div>
    {#snippet right()}{@render outline()}{/snippet}
  </Frame>
</div>
