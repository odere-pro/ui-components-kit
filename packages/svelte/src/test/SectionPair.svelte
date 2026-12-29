<script lang="ts">
  import Section from '../components/Section/Section.svelte';

  type Props = { paragraphs: string[]; prefix?: string; level?: 2 | 3; numbered?: boolean };

  const { paragraphs, prefix = '', level, numbered = false }: Props = $props();
  const levels = $derived(level === undefined ? {} : { level });
  const parts = [
    { id: 'install', title: 'Install', number: '1.1' },
    { id: 'run', title: 'Run', number: '1.2' },
  ];
</script>

{#each parts as { id, title, number } (id)}<Section
    id={`${prefix}${id}`}
    {title}
    {...levels}
    {...numbered ? { number } : {}}
  >
    {#each paragraphs as paragraph, i (i)}<p>{paragraph}</p>{/each}
  </Section>{/each}
