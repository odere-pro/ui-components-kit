<script lang="ts">
  import ChangePreview from '../../../components/ChangePreview/ChangePreview.svelte';
  import InlineDiff from '../../../components/InlineDiff/InlineDiff.svelte';
  import ReviewPanel from '../../../components/ReviewPanel/ReviewPanel.svelte';
  import TaskCard from '../../../components/TaskCard/TaskCard.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import PartGuide from './PartGuide.svelte';
  import { agent, diffLines, runTime, stateLabels } from './case-data.ts';
  import { diffTexts, reportHunks, reviewFiles, taskTexts } from './part-data.ts';
  import { bindAgentParts } from './review.ts';

  const files = reviewFiles.map(({ file, added, removed }) => ({ file, added, removed }));
</script>

<div {@attach whileShown(bindAgentParts)}>
  <PartGuide
    name="ChangePreview"
    job="Shows what the agent wants to change, before anything changes."
    use="For 1 change that the user accepts or refuses as a whole."
    avoid="For a change that is already in the file. Use an InlineDiff."
  >
    <ChangePreview
      agentLine={{ label: 'Agent', stateLabels, time: runTime }}
      title="Leave out the closed orders"
      file="src/report.ts"
      lines={diffLines}
      applyLabel="Apply"
      discardLabel="Discard"
      acceptedText="Applied"
      rejectedText="Discarded"
      removedText="Removed"
      addedText="Added"
    />
  </PartGuide>
  <PartGuide
    name="InlineDiff"
    job="Shows the diff of a file that the agent changed. The user accepts or rejects each change."
    use="In a message or in a ReviewPanel. Undo takes a decision back, so no question comes first."
    avoid="2 times on 1 page. Each InlineDiff has a seal button, and a page has 1."
  >
    <InlineDiff file="src/report.ts" hunks={reportHunks} texts={diffTexts} />
  </PartGuide>
  <div data-review-example>
    <PartGuide
      name="TaskCard"
      job="One task in a list: its state, its age, its branch and how much changed."
      use="On a page where the user follows more than 1 task. The button opens the ReviewPanel: try it."
      avoid="In the chat, or for a card with other content. Use a Card."
    >
      <TaskCard
        title="Count only the open orders"
        state="waiting-for-input"
        stateLabel={stateLabels['waiting-for-input']}
        age="14 min"
        {agent}
        branch="agent/open-orders"
        added={2}
        removed={1}
        filesChanged={2}
        openLabel="Open the review"
        texts={taskTexts}
      />
    </PartGuide>
    <PartGuide
      name="ReviewPanel"
      job="All changed files of 1 task. The user looks at 1 file at a time and then commits."
      use="After the user opens a TaskCard. Then move the focus to the title of the panel."
      avoid="For a change in 1 file inside a chat. An InlineDiff is enough."
    >
      <p class="part-guide-answer" data-review-closed hidden>
        Press “Open the review” on the TaskCard above.
      </p>
      <div data-review-panel>
        <ReviewPanel
          task="Count only the open orders"
          {files}
          commitLabel="Commit"
          closedLabel="Committed"
          addedText="Added"
          removedText="Removed"
        >
          {#snippet changes()}
            {#each reviewFiles as { file, hunks }, index (file)}<div
                data-file={file}
                hidden={index > 0}
              >
                <InlineDiff {file} {hunks} texts={diffTexts} />
              </div>{/each}
          {/snippet}
        </ReviewPanel>
      </div>
    </PartGuide>
  </div>
</div>
