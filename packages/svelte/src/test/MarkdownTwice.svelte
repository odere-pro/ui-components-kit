<script lang="ts">
  import { markdown } from '@odere-pro/ui-components-kit-core';
  import Markdown from '../components/Markdown/Markdown.svelte';

  type Props = { withParts?: boolean };

  const { withParts = false }: Props = $props();
  const part = (number: string) => (withParts ? { part: number } : {});
  const { texts } = markdown.fixtures.default;
  const steps = (store: string) => `# Open the ${store} store

Read [the steps](#steps) and [the key](#key). They come from the owner[^1].

## Steps

Open the door. <a id="key"></a>The key is at the desk.

[^1]: The owner of the ${store} store.
`;
</script>

<main>
  <Markdown text={steps('north')} {texts} {...part('1')} />
  <Markdown text={steps('south')} {texts} {...part('2')} />
</main>
