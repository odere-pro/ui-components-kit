<script lang="ts">
  import './fonts.css';
  import RoleCopy from './RoleCopy.svelte';
  import { cssVariable } from '../../kit/tokens.ts';
  import { groups } from './roles.ts';

  const partsOf = (id: string): string =>
    ['size', 'weight', 'line-height', 'letter-spacing']
      .map((part) => `--role-${part}: ${cssVariable(`type.${id}.${part}`)}`)
      .join('; ');
</script>

{#each groups as { title, list } (title)}<div class="fonts-group">
    <h3>{title}</h3>
    <ul role="list">
      {#each list as { id, name, size, lineHeight, weight, example, when, from } (id)}<li>
          <p class="fonts-example" data-role={id} style={partsOf(id)}>{example}</p>
          <div class="fonts-facts">
            <div>
              <p class="fonts-name">{name}</p>
              <p data-muted>
                {`${String(size)} px, line ${String(lineHeight)} px, weight ${String(weight)}`}
              </p>
            </div>
            <div>
              <p>{when}</p>
              <p data-muted>{`You get it from: ${from}`}</p>
            </div>
            <RoleCopy role={id} {name} />
          </div>
        </li>{/each}
    </ul>
  </div>{/each}
