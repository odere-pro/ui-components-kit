<script lang="ts">
  import ChangePreview from '../../../components/ChangePreview/ChangePreview.svelte';
  import ChatBubble from '../../../components/ChatBubble/ChatBubble.svelte';
  import Composer from '../../../components/Composer/Composer.svelte';
  import Kicker from '../../../components/Kicker/Kicker.svelte';
  import ProgressLog from '../../../components/ProgressLog/ProgressLog.svelte';
  import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import { change, log, workingText } from './app-data.ts';
</script>

<div class="screen-work">
  <div class="screen-chat">
    <Kicker text="Chat" />
    <ChatBubble author="You">
      <p data-guide-question>Give the new file a free name and try again.</p>
    </ChatBubble>
    <div class="screen-answer" data-when="waits" hidden>
      <ProvenanceBadge label="Written by" agent="agent-2" />
      <p>
        The folder already has a file with the name start.md. I propose start-2.md. Apply the
        change, and I move the docs.
      </p>
    </div>
    <Composer
      label="Reply to the agent"
      placeholder="Reply to the agent"
      sendLabel="Send"
      stopLabel="Stop the agent"
      working={workingText}
      data-working-text={workingText}
    />
  </div>
  <div class="screen-block">
    <div class="screen-block" data-when="works">
      <Kicker text="Steps" />
      <ProgressLog {...log} />
    </div>
    <div class="screen-block" data-when="waits" hidden>
      <Kicker text="The change" />
      <ChangePreview {...change} />
    </div>
  </div>
</div>
