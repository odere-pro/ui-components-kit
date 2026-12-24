<script lang="ts">
  import type { Snippet } from 'svelte';
  import { roles } from './roles.ts';

  type Props = {
    role: string;
    part?: string;
    phone?: string;
    group?: boolean;
    children: Snippet;
  };

  const { role: id, part, phone = id, group = false, children }: Props = $props();
  const roleOf = (name: string) => {
    const found = roles.find((each) => each.id === name);
    if (found === undefined) throw new Error(`There is no type role "${name}"`);
    return found;
  };
  const role = $derived(roleOf(id));
  const small = $derived(roleOf(phone));
</script>

<div class="example-row" data-type={id} data-part-of={part} data-group={group ? '' : undefined}>
  <p class="example-tag">
    <strong>{role.name}</strong><span data-screen="wide">{`${String(role.size)} px`}</span><span
      data-screen="phone"
    >
      {`${String(small.size)} px`}
    </span>
  </p>
  <div>{@render children()}</div>
</div>
