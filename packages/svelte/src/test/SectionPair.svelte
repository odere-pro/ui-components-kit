<script lang="ts">
  import Section from '../components/Section/Section.svelte';

  type Props = { paragraphs: string[]; prefix?: string; level?: 2 | 3 };

  const { paragraphs, prefix = '', level }: Props = $props();
  const levels = $derived(level === undefined ? {} : { level });
  const parts = [
    { id: 'install', title: 'Install' },
    { id: 'run', title: 'Run' },
  ];
</script>

{#each parts as { id, title } (id)}<Section id={`${prefix}${id}`} {title} {...levels}>
    {#each paragraphs as paragraph, i (i)}<p>{paragraph}</p>{/each}
  </Section>{/each}
