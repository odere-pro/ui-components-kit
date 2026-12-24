<script lang="ts">
  import KitPage from '../../kit/KitPage.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitWords from '../../kit/KitWords.svelte';
  import LookRules from './LookRules.svelte';
  import MessageRules from './MessageRules.svelte';
  import Questions from './Questions.svelte';
  import Start from './Start.svelte';

  const sections = [
    { id: 'start', title: 'Start' },
    { id: 'pages', title: 'Find the page for your question' },
    { id: 'look', title: 'How a screen looks' },
    { id: 'messages', title: 'What a screen says' },
    { id: 'all-words', title: 'All words of the guide' },
  ];
</script>

<KitPage
  title="Principles"
  goal="This page helps you to start: put the first component on a page, find the page for your question, and learn the 7 rules that are true for each screen."
  words={['agent', 'component', 'mode', 'prop', 'seal', 'token']}
  {sections}
>
  <KitSection
    id="start"
    title="Start"
    text="The library is a set of Svelte components with their styles. You need 3 steps for the first page."
  >
    <Start />
  </KitSection>
  <KitSection
    id="pages"
    title="Find the page for your question"
    text="Each page of the guide answers a few questions. Open the one that you need now."
  >
    <Questions />
  </KitSection>
  <KitSection
    id="look"
    title="How a screen looks"
    text="The components follow these 5 rules already. You need the rules when you put components together, and when you build a component of your own."
  >
    <LookRules />
  </KitSection>
  <KitSection
    id="messages"
    title="What a screen says"
    text="These 2 rules are about words. They decide if the user understands what happens."
  >
    <MessageRules />
  </KitSection>
  <KitSection
    id="all-words"
    title="All words of the guide"
    text="Each page explains its own words at the top. This is the full list."
  >
    <KitWords />
  </KitSection>
</KitPage>
