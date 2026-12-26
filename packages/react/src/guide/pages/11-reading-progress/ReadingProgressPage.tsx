import List from '../../../components/List/List.tsx';
import ProgressBar from '../../../components/ProgressBar/ProgressBar.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitPage from '../../kit/KitPage.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import CodeBlock from './CodeBlock.tsx';
import ProgressExample from './ProgressExample.tsx';
import ProgressParts from './ProgressParts.tsx';
import pageCode from './example/Handbook.tsx?raw';
import sideCode from './example/HandbookSide.tsx?raw';
import { questions } from './progress-data.ts';

const sections = [
  { id: 'example', title: 'A long page, ready to try' },
  { id: 'choose', title: 'Which component answers which question' },
  { id: 'components', title: 'The 4 components' },
  { id: 'connect', title: 'Connect them to the scroll' },
  { id: 'phone', title: 'On a phone' },
  { id: 'rules', title: 'Rules' },
];

export default function ReadingProgressPage() {
  return (
    <KitPage
      title="Reading progress"
      goal="This page helps you to show readers of a long page where they are, how much is left and how to jump to another part."
      words={['mode', 'outline', 'part', 'section', 'side-column']}
      sections={sections}
    >
      <KitSection
        id="example"
        title="A long page, ready to try"
        text="Scroll in the frame. In the left column, the line moves to the part that you read, the dots fill, and the text under them counts the parts. A narrow screen has no left column: there, the bar at the top counts the parts."
      >
        <ProgressExample title="Example: a handbook with 9 parts" />
      </KitSection>
      <KitSection
        id="choose"
        title="Which component answers which question"
        text="Use a component only if your reader asks this question. A page with almost no scroll needs none of them."
      >
        <Table
          head={['The reader asks', 'Use', 'When']}
          rows={questions}
          caption="Which component answers which question"
          captionHidden
          rowHeader={1}
        />
      </KitSection>
      <KitSection id="components" title="The 4 components">
        <ProgressParts sections={sections} />
      </KitSection>
      <KitSection
        id="connect"
        title="Connect them to the scroll"
        text="You write no code for the scroll. The components find each other by their ids and numbers, and their scripts do the rest."
      >
        <List
          numbered
          items={[
            {
              text: 'Put each topic in a Part, with an id and a number. Start with 1 and leave no number out.',
            },
            { text: 'Give the PartNav the same ids and numbers.' },
            {
              text: 'Give the ProgressBar a template. With it, the bar follows the scroll. {percent} becomes the number.',
            },
            {
              text: 'Give it a detail and a detailTemplate for “Part 1 of 2”. {part} and {total} become the numbers.',
            },
            {
              text: 'Put a Section with an id under each heading. Give each part its Toc, with its number.',
            },
          ]}
        />
        <p>
          These 2 files make a page that works on a wide screen and on a phone. Install
          @odere-pro/ui-components-kit-core and @odere-pro/ui-components-kit-icons too.
        </p>
        <CodeBlock code={pageCode} what="The page of the handbook" file="Handbook.tsx" />
        <CodeBlock code={sideCode} what="The left column of the handbook" file="HandbookSide.tsx" />
        <p>
          The address of the page follows the reader too. So a copied link opens at the part that
          they read.
        </p>
      </KitSection>
      <KitSection
        id="phone"
        title="On a phone"
        text="The left column becomes a bar at the top, 1 line high. The bar cuts what does not fit, and a PartNav does not fold by itself. So HandbookSide shows a button with the list and the place as text, and hides the rest."
      >
        <ProgressExample title="Example: the same handbook on a phone" phone />
        <p>
          The order in the bar and in the left column is a proposal, until the design rules say
          more.
        </p>
      </KitSection>
      <KitSection id="rules" title="Rules">
        <KitRule
          title="Say the place in words that the reader knows"
          text="A percentage says how much. A part says where. Together they answer both questions."
          use="The percentage at the bar, and the part under it."
          avoid="A bar with numbers from the code. The reader does not count screens."
          useExample={
            <div className="progress-bar">
              <ProgressBar
                label="Read so far"
                value={33}
                text="33%"
                detail="Part 3 of 9"
                variant="dotted"
              />
            </div>
          }
          avoidExample={
            <div className="progress-bar">
              <ProgressBar label="Scroll" value={33} text="2,140 / 6,480" variant="dotted" />
            </div>
          }
        />
        <KitRule
          title="One bar for the page"
          text="The bar is a quiet help next to the text. A bar for each part makes the reader compare bars, and not read."
          use="1 bar for all parts."
          avoid="A bar for each part."
          useExample={
            <div className="progress-bar">
              <ProgressBar label="Read so far" value={50} text="50%" variant="dotted" />
            </div>
          }
          avoidExample={
            <div className="progress-bar">
              <ProgressBar label="The place" value={100} text="100%" variant="dotted" />
              <ProgressBar label="The team" value={50} text="50%" variant="dotted" />
              <ProgressBar label="The plan of the room" value={0} text="0%" variant="dotted" />
            </div>
          }
        />
      </KitSection>
    </KitPage>
  );
}
