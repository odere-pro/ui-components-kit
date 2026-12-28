<script lang="ts">
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import Part from '@odere-pro/ui-components-kit-svelte/Part.svelte';
  import PartEnd from '@odere-pro/ui-components-kit-svelte/PartEnd.svelte';
</script>

<DocLayout title="The report guide" leftLabel="Guide">
  <Part id="start" number="1" kicker="Part 1" title="Start" level={2}>
    <p>Install the tool.</p>
    <PartEnd label="After: Start" next={{ href: '#use', label: 'Next: Use it' }} />
  </Part>
  <Part id="use" number="2" kicker="Part 2" title="Use it" level={2}>
    <p>Run the first report.</p>
    <PartEnd
      label="After: Use it"
      previous={{ href: '#start', label: 'Previous: Start' }}
      source={{
        href: 'https://example.com/guide/use.md',
        label: 'View source',
        externalHint: '(opens in a new tab)',
      }}
    />
  </Part>
</DocLayout>
