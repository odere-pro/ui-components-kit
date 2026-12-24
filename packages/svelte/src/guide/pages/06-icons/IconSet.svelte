<script lang="ts">
  import './icons.css';
  import { iconNamed } from '../../../icon-named.ts';
  import KitCopy from '../../kit/KitCopy.svelte';
  import { groupProblems, iconGroups } from './icon-groups.ts';

  const problems = groupProblems();
  if (problems.length > 0) throw new Error(`The Icons page: ${problems.join('; ')}`);
</script>

{#each iconGroups as { title, text, icons } (title)}<div class="icons-group">
    <h3>{title}</h3>
    <p>{text}</p>
    <ul role="list">
      {#each icons as { name, job } (name)}<li>
          <span>{job}</span>
          <KitCopy value={name} label="Copy the name">{@html iconNamed(name, 20)}</KitCopy>
        </li>{/each}
    </ul>
  </div>{/each}
