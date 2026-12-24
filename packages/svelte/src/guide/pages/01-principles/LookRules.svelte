<script lang="ts">
  import './principles.css';
  import Button from '../../../components/Button/Button.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import KitRule from '../../kit/KitRule.svelte';

  const change = {
    label: 'Run 41',
    title: 'Count only the open orders',
    text: 'The agent changed 2 files.',
  };
  const cards = [
    { tone: 'working', title: 'Runs', text: '2,140 this week' },
    { tone: 'waiting', title: 'Reviews', text: '1 waits for you' },
    { tone: 'done', title: 'Agents', text: '4 are ready' },
  ];
</script>

<KitRule
  title="Let the content lead"
  text="The page is grey and mostly empty, so the user sees the content first and not the decoration. Leave space empty. Do not fill it."
  use="Grey cards. The titles are the first thing that you read."
  avoid="A colour for each card. The colours are louder than the text, and they mean nothing."
>
  {#snippet useExample()}
    <div class="principles-stack">
      {#each cards as { title, text } (title)}<Card {title} {text} level={4} />{/each}
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="principles-stack">
      {#each cards as { tone, title, text } (title)}<div class="principles-loud" data-tone={tone}>
          <strong>{title}</strong><span>{text}</span>
        </div>{/each}
    </div>
  {/snippet}
</KitRule>
<KitRule
  title="1 seal button on each page"
  text="Decide what the user must do next. That button has the seal. If you cannot decide, no button has it. An open dialog can have 1 more."
  use="The user sees at once that the next step is Apply."
  avoid="Each button asks for attention, so none of them gets it."
>
  {#snippet useExample()}
    <Card {...change} level={4}>
      {#snippet actions()}
        <Button label="Open the log" inert /><Button label="Discard" inert /><Button
          label="Apply"
          seal
          inert
        />
      {/snippet}
    </Card>
  {/snippet}
  {#snippet avoidExample()}
    <Card {...change} level={4}>
      {#snippet actions()}
        <Button label="Open the log" seal inert /><Button label="Discard" seal inert /><Button
          label="Apply"
          seal
          inert
        />
      {/snippet}
    </Card>
  {/snippet}
</KitRule>
<KitRule
  title="A background or an edge, not both"
  text="A box needs 1 sign that shows where it ends. A card has a background. A field has an edge. A second sign adds only noise."
  use="The card has a background and no edge. The field in it has an edge and no background."
  avoid="The card has a background, an edge and a shadow, and the button has an edge too."
>
  {#snippet useExample()}
    <Card title="New run" level={4}>
      <Field label="Agent name" name="principle-agent" value="agent-2" />
      {#snippet actions()}
        <Button label="Start the run" inert />
      {/snippet}
    </Card>
  {/snippet}
  {#snippet avoidExample()}
    <div class="principles-boxed">
      <Card title="New run" level={4}>
        <Field label="Agent name" name="principle-boxed-agent" value="agent-2" />
        {#snippet actions()}
          <Button label="Start the run" inert />
        {/snippet}
      </Card>
    </div>
  {/snippet}
</KitRule>
<KitRule
  title="Take each space from the scale"
  text="The library has 9 sizes for space, and each size is about 1.6 times the size before it. Things that belong together get a small size. Things that do not belong together get a larger one. Page 2 shows each size."
  use="The text is close to its title, and the 2 groups are far apart. You see 2 groups without a line."
  avoid="The same space everywhere. You must read the words to find what belongs together."
>
  {#snippet useExample()}
    <div class="principles-groups">
      <p><strong>Run 41</strong><span>2 files changed</span></p>
      <p><strong>Run 42</strong><span>1 file changed</span></p>
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="principles-groups" data-even>
      <p><strong>Run 41</strong><span>2 files changed</span></p>
      <p><strong>Run 42</strong><span>1 file changed</span></p>
    </div>
  {/snippet}
</KitRule>
<KitRule
  title="Build for light and dark at the same time"
  text="The app follows the setting of the system, so each user sees only 1 of the 2 modes. Use the tokens, then check each screen in both."
  use="The same card in the 2 modes. The code is the same, and the tokens change."
  avoid="A card with a typed white background. It is correct in the light mode and glares in the dark mode."
>
  {#snippet useExample()}
    <div class="principles-modes">
      <div data-mode="light"><Card {...change} level={4} /></div>
      <div data-mode="dark"><Card {...change} level={4} /></div>
    </div>
  {/snippet}
  {#snippet avoidExample()}
    <div class="principles-modes">
      <div data-mode="light"><Card {...change} level={4} /></div>
      <div data-mode="dark"><Card {...change} level={4} data-mode="light" /></div>
    </div>
  {/snippet}
</KitRule>
