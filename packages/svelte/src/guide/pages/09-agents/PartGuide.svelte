<script lang="ts">
  import './parts.css';
  import type { Snippet } from 'svelte';

  type Props = {
    name: string;
    job: string;
    use: string;
    avoid: string;
    children: Snippet;
  };

  const { name, job, use, avoid, children }: Props = $props();
</script>

<div class="part-guide">
  <div class="part-guide-text">
    <h3>{name}</h3>
    <p>{job}</p>
    <dl>
      <div>
        <dt>Use</dt>
        <dd>{use}</dd>
      </div>
      <div>
        <dt>Do not use</dt>
        <dd>{avoid}</dd>
      </div>
    </dl>
  </div>
  <div class="part-guide-example">{@render children()}</div>
</div>
