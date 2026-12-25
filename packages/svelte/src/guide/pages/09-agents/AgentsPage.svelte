<script lang="ts">
  import './agents.css';
  import Button from '../../../components/Button/Button.svelte';
  import List from '../../../components/List/List.svelte';
  import KitPage from '../../kit/KitPage.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import AgentState from '../../../components/AgentState/AgentState.svelte';
  import ProvenanceBadge from '../../../components/ProvenanceBadge/ProvenanceBadge.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import Aura from './Aura.svelte';
  import CodeBlock from '../11-reading-progress/CodeBlock.svelte';
  import AgentCase from './AgentCase.svelte';
  import ChangeParts from './ChangeParts.svelte';
  import StateTable from './StateTable.svelte';
  import TalkParts from './TalkParts.svelte';
  import WorkParts from './WorkParts.svelte';
  import { agent } from './case-data.ts';
  import chatCode from './example/AgentChat.svelte?raw';
  import { events } from './part-data.ts';

  const sections = [
    { id: 'case', title: 'One task from start to end' },
    { id: 'states', title: 'The 4 states of an agent' },
    { id: 'aura', title: 'The aura' },
    { id: 'talk', title: 'Components for the chat' },
    { id: 'work', title: 'Components for the work' },
    { id: 'change', title: 'Components for a change' },
    { id: 'rules', title: 'Rules' },
    { id: 'events', title: 'Events that your app handles' },
    { id: 'code', title: 'A chat to copy' },
  ];
</script>

<KitPage
  title="Agents"
  goal="This page helps you to build a screen where a user gives a task to an AI agent, follows the work and decides on the result."
  words={['agent', 'aura', 'diff', 'event', 'log', 'quiet-button', 'seal', 'state']}
  {sections}
>
  <KitSection
    id="case"
    title="One task from start to end"
    text="This is a real chat, made of the components of the library. Press Next step, or use the chat yourself: write in the field, send, try again and apply. The text of each step tells what shows, why, and what your code does."
  >
    <AgentCase />
  </KitSection>
  <KitSection
    id="states"
    title="The 4 states of an agent"
    text="An agent is always in 1 of these 4 states. Use only these words, so the user learns them 1 time."
  >
    <StateTable />
  </KitSection>
  <KitSection id="aura" title="The aura"><Aura /></KitSection>
  <KitSection
    id="talk"
    title="Components for the chat"
    text="The user and the agent write in the same column. The words of the user have a background, and the words of the agent have none."
  >
    <TalkParts />
  </KitSection>
  <KitSection
    id="work"
    title="Components for the work"
    text="The work of the agent stays apart from what it says. The user sees that it goes on, and opens the detail only when they want it."
  >
    <WorkParts />
  </KitSection>
  <KitSection
    id="change"
    title="Components for a change"
    text="Ask first when the user cannot undo the change, or when it costs money: show a ChangePreview, and write nothing before the user presses Apply. When the user can undo the change, the agent can write it first. Then show an InlineDiff for 1 file, or a ReviewPanel for all files of a task."
  >
    <p>While a change waits for the user, the chat shows these components, from top to bottom:</p>
    <List
      numbered
      items={[
        { text: 'ChatBubble, with the task of the user' },
        { text: 'AgentLabel and ProgressLog. The last row says “Waiting for input”' },
        { text: 'ChangePreview, with Apply and Discard' },
        { text: 'Composer, with no aura' },
      ]}
    />
    <ChangeParts />
  </KitSection>
  <KitSection id="rules" title="Rules">
    <KitRule
      title="Say the state in words"
      text="A colour or a moving icon alone does not tell what happens. Some users do not see the colour, and nobody knows what a coloured square means."
      use="The word, with the coloured square in front of it."
      avoid="Only a coloured square."
    >
      {#snippet useExample()}
        <AgentState state="waiting-for-input" label="Waiting for input" />
      {/snippet}
      {#snippet avoidExample()}
        <span class="agents-mark" role="img" aria-label="A coloured square with no word"></span>
      {/snippet}
    </KitRule>
    <KitRule
      title="Show who wrote a text"
      text="The user must know which words come from an agent, because an agent can be wrong."
      use="A ProvenanceBadge above the text, and the text in the muted colour."
      avoid="Text of an agent that looks like text of the page."
    >
      {#snippet useExample()}
        <div class="agents-answer">
          <ProvenanceBadge label="Written by" {agent} />
          <p>The report counts 38 open orders.</p>
        </div>
      {/snippet}
      {#snippet avoidExample()}
        <p class="agents-plain">The report counts 38 open orders.</p>
      {/snippet}
    </KitRule>
    <KitRule
      title="Ask 1 time"
      text="The user reads the change and presses the button. That is the answer. A second question teaches them to press without reading."
      use="1 seal button that says what happens, and a quiet button for the other choice."
      avoid="A question after the user has already decided."
    >
      {#snippet useExample()}
        <div class="kit-row" inert>
          <Button label="Discard" /><Button label="Apply" seal />
        </div>
      {/snippet}
      {#snippet avoidExample()}
        <div class="agents-answer" inert>
          <p>Are you sure that you want to apply the change?</p>
          <div class="kit-row"><Button label="No" /><Button label="Yes" seal /></div>
        </div>
      {/snippet}
    </KitRule>
  </KitSection>
  <KitSection
    id="events"
    title="Events that your app handles"
    text="A component never does the work itself. It sends an event, and your app decides. Each event bubbles, so 1 listener on the chat is enough. Call event.preventDefault() to refuse a decision."
  >
    <Table
      head={['Component', 'Event', 'What it carries', 'What your app does']}
      rows={events}
      caption="The events of the agent components"
      captionHidden
      compact
    />
  </KitSection>
  <KitSection
    id="code"
    title="A chat to copy"
    text="This file sends the task to your server, shows the aura while the agent works, and then shows the answer or an error. Change /api/agent to your own address. The object compose comes from @odere-pro/ui-components-kit-core, so install that package too."
  >
    <CodeBlock code={chatCode} what="A chat with an agent" file="AgentChat.svelte" />
  </KitSection>
</KitPage>
