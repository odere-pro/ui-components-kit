<script lang="ts">
  import List from '../components/List/List.svelte';
  import Quote from '../components/Quote/Quote.svelte';

  type Props = { text: string };

  const { text }: Props = $props();
</script>

<p>{text}</p>
<List items={[{ text }]} />
<Quote {text} />
