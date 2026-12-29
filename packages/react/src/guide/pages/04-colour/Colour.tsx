import KitPage from '../../kit/KitPage.tsx';
import KitSection from '../../kit/KitSection.tsx';
import Contrast from './Contrast.tsx';
import Rules from './Rules.tsx';
import Seal from './Seal.tsx';
import Series from './Series.tsx';
import States from './States.tsx';
import Swatches from './Swatches.tsx';
import { codes, edges, grounds, texts } from './colours.ts';

const sections = [
  { id: 'seal', title: 'The seal comes first' },
  { id: 'text', title: 'Text and backgrounds' },
  { id: 'edges', title: 'Lines and edges' },
  { id: 'states', title: 'The states of an agent' },
  { id: 'series', title: 'The colours of a chart' },
  { id: 'code', title: 'The colours of code' },
  { id: 'contrast', title: 'Contrast' },
  { id: 'rules', title: 'Rules for each screen' },
];

export default function Colour() {
  return (
    <KitPage
      title="Colour"
      goal="This page helps you to choose each colour of a screen, and to know that people can read it."
      words={['contrast', 'ink', 'mark', 'mode', 'seal', 'series', 'theme', 'token', 'wash']}
      sections={sections}
    >
      <KitSection
        id="seal"
        title="The seal comes first"
        text="Before you choose another colour, decide what the user must do next on this screen. That button gets the seal. Everything else on the screen is grey, so the eye goes to the seal at once."
      >
        <Seal />
      </KitSection>
      <KitSection
        id="text"
        title="Text and backgrounds"
        text="Most of a screen needs only these colours: 2 for text and 4 to put behind it. A component sets them for you. Choose one yourself only when you build a component of your own."
      >
        <Swatches list={texts} />
        <Swatches list={grounds} />
      </KitSection>
      <KitSection
        id="edges"
        title="Lines and edges"
        text="A line divides, and an edge shows where the user can click. So the edge of a control is stronger than a line."
      >
        <Swatches list={edges} />
      </KitSection>
      <KitSection
        id="states"
        title="The states of an agent"
        text="These 4 colours tell what an agent does. Each one has a full colour for a small square or an icon, and a pale wash to put behind text. Do not use them for anything else, such as a sale or a new feature."
      >
        <States />
      </KitSection>
      <KitSection
        id="series"
        title="The colours of a chart"
        text="A chart with 2 or more series takes these colours in this order. The first series takes series 1, the second takes series 2. Do not change the order: then the same series has the same colour in each chart."
      >
        <Series />
      </KitSection>
      <KitSection
        id="code"
        title="The colours of code"
        text="These 4 colours are for the parts of a code block. Each other word of the code keeps the text colour. They help the eye, but they are not a sign: the code means the same in 1 colour. In print, only a comment has another colour than the text."
      >
        <Swatches list={codes} />
      </KitSection>
      <KitSection id="contrast" title="Contrast">
        <Contrast />
      </KitSection>
      <KitSection id="rules" title="Rules for each screen">
        <Rules />
      </KitSection>
    </KitPage>
  );
}
