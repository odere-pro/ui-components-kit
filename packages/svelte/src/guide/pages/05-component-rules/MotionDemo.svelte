<script lang="ts">
  import type { Snippet } from 'svelte';
  import './motion.css';
  import Button from '../../../components/Button/Button.svelte';
  import KitCopy from '../../kit/KitCopy.svelte';
  import { cssVariable } from '../../kit/tokens.ts';
  import { timeOf } from './part-data.ts';

  type Props = {
    title: string;
    use: string;
    reduced: string;
    play?: 'hover' | 'toast' | 'working' | 'scroll';
    playLabel?: string;
    duration?: string;
    children: Snippet;
  };

  const { title, use, reduced, play, playLabel, duration, children }: Props = $props();
</script>

<div class="rules-motion" data-motion={play}>
  <div data-motion-box>{@render children()}</div>
  <div>
    <h3>{title}</h3>
    <p>{use}</p>
    <dl>
      <div>
        <dt>Time</dt>
        <dd>{duration === undefined ? 'The browser decides' : timeOf(duration)}</dd>
      </div>
      <div>
        <dt>Reduced motion</dt>
        <dd>{reduced}</dd>
      </div>
    </dl>
    <div class="kit-row">
      {#if playLabel !== undefined}<div data-motion-play>
          <Button label={playLabel} />
        </div>{/if}{#if duration !== undefined}<KitCopy
          value={cssVariable(duration)}
          label="Copy the time"
        />{/if}
    </div>
  </div>
</div>
