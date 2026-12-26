import KitPage from '../../kit/KitPage.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitWords from '../../kit/KitWords.tsx';
import LookRules from './LookRules.tsx';
import MessageRules from './MessageRules.tsx';
import Questions from './Questions.tsx';
import Start from './Start.tsx';

const sections = [
  { id: 'start', title: 'Start' },
  { id: 'pages', title: 'Find the page for your question' },
  { id: 'look', title: 'How a screen looks' },
  { id: 'messages', title: 'What a screen says' },
  { id: 'all-words', title: 'All words of the guide' },
];

export default function Principles() {
  return (
    <KitPage
      title="Principles"
      goal="This page helps you to start: put the first component on a page, find the page for your question, and learn the 7 rules that are true for each screen."
      words={['agent', 'component', 'mode', 'prop', 'seal', 'token']}
      sections={sections}
    >
      <KitSection
        id="start"
        title="Start"
        text="The library is a set of React components with their styles. You need 3 steps for the first page."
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
  );
}
