<script lang="ts">
  import { resolve } from '$app/paths';
  import * as core from '@odere-pro/ui-components-kit-core';
  import * as css from '@odere-pro/ui-components-kit-css';
  import * as svelte from '@odere-pro/ui-components-kit-svelte';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import { names } from '#lib/samples.ts';

  const entries = Object.entries({ core, css, svelte });
</script>

<svelte:head><title>Fixture app</title></svelte:head>

<ul>
  {#each entries as [name, entry] (name)}
    <li data-package={name}>{Object.keys(entry).length}</li>
  {/each}
</ul>
<Button label="Save" seal />
<ul>
  {#each names as name (name)}<li>
      <a href={resolve('/first/[name]', { name })}>{name}</a>
    </li>{/each}
</ul>
