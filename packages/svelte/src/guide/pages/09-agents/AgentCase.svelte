<script lang="ts">
  import './case.css';
  import { arrowClockwise16, chevronRight16, play16 } from '@odere-pro/ui-components-kit-icons';
  import Button from '../../../components/Button/Button.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import CaseStage from './CaseStage.svelte';
  import { bindCase } from './case.ts';
  import { caseSteps } from './case-steps.ts';
</script>

<div class="agent-case" data-agent-case {@attach whileShown(bindCase)}>
  <div class="case-side">
    <div class="kit-row" data-case-controls hidden>
      <Button label="Next step" value="next">{@html chevronRight16}</Button><Button
        label="Play"
        value="play"
      >
        {@html play16}
      </Button><Button label="Start again" value="restart">{@html arrowClockwise16}</Button>
    </div>
    <div class="case-text">
      <div role="status">
        {#each caseSteps as { title }, index (title)}<div
            class="case-title"
            data-from={index + 1}
            data-to={index + 1}
            hidden={index > 0}
          >
            <p>Step {index + 1} of {caseSteps.length}</p>
            <h3>{title}</h3>
          </div>{/each}
      </div>
      {#each caseSteps as { title, parts, why, event, handle }, index (title)}<dl
          class="case-step"
          data-from={index + 1}
          data-to={index + 1}
          hidden={index > 0}
        >
          <div>
            <dt>What shows</dt>
            <dd>{parts}</dd>
          </div>
          <div>
            <dt>Why</dt>
            <dd>{why}</dd>
          </div>
          <div>
            <dt>Event</dt>
            <dd>
              {#if event === 'No event'}{event}{:else}<code>{event}</code>{/if}
            </dd>
          </div>
          <div>
            <dt>What your app does</dt>
            <dd>{handle}</dd>
          </div>
        </dl>{/each}
      <p class="case-hint" role="status" data-case-hint></p>
    </div>
  </div>
  <CaseStage />
</div>
