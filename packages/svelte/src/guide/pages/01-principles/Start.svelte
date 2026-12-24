<script lang="ts">
  import './principles.css';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Markdown from '../../../components/Markdown/Markdown.svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import { texts } from '../02-layout/code.ts';
  import { install, startCode } from './start-code.ts';
</script>

<ol class="principles-start">
  <li>
    <h3>Install 2 packages in your SvelteKit app</h3>
    <KitCopy value={install} label="Copy the command" />
    <p>
      The packages are not on npm yet, so this command works after the first release. Until then,
      copy how <code>fixtures/sveltekit-app</code> in the repository installs them from files.
    </p>
  </li>
  <li>
    <h3>Load the styles and use a component</h3>
    <p>
      <code>theme.css</code> brings the colours, the sizes and the fonts. Import it 1 time, in the
      layout of your app. Each component has its own path and brings its own style. The prop
      <code>seal</code> makes the main button.
    </p>
    <Markdown text={startCode} {texts} idPrefix="start-code-" />
    <p>The page shows this card:</p>
    <Card title="Count only the open orders" text="The agent changed 2 files.">
      {#snippet actions()}
        <Button label="Discard" inert /><Button label="Apply" seal inert />
      {/snippet}
    </Card>
  </li>
  <li>
    <h3>Keep light or dark, if you need it</h3>
    <p>
      The page follows the setting of the system. To keep 1 mode, write <code>
        data-mode="light"
      </code>
      or <code>data-mode="dark"</code> on the <code>html</code> tag.
    </p>
  </li>
</ol>
