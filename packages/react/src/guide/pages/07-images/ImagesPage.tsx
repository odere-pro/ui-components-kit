import './images.css';
import Figure from '../../../components/Figure/Figure.tsx';
import Table from '../../../components/Table/Table.tsx';
import KitPage from '../../kit/KitPage.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import PageCode from '../06-icons/PageCode.tsx';
import {
  figureCode,
  glossy,
  hills,
  pictureOfTable,
  responsiveCode,
  sharpWidth,
} from './pictures.ts';

const sections = [
  { id: 'when', title: 'When to use a picture' },
  { id: 'size', title: 'How large it is' },
  { id: 'alternative', title: 'Alternative text' },
  { id: 'caption', title: 'Caption' },
  { id: 'modes', title: 'Light and dark mode' },
  { id: 'code', title: 'Use it in your code' },
];
const hillsAlt = 'Low hills in fog, with the sun above them';
const jobs = [
  ['It shows something that the text does not say', 'Say what the reader must see', hillsAlt],
  ['It is inside a link', 'Say where the link goes', 'Home page of the weekly report'],
  ['It is a chart or a diagram', 'Say the result', 'Friday has the most runs: 64'],
  ['It is only there for the look', 'Leave the text empty', 'alt=""'],
];
const tableHead = ['Task', 'Agent', 'Time'];
const tableRows = [
  ['Fix the link check', 'agent-1', '1:05'],
  ['Update the report', 'agent-2', '0:42'],
];
const modes = ['light', 'dark'] as const;

export default function ImagesPage() {
  return (
    <KitPage
      title="Images"
      goal="Decide if a page needs a picture, and add it with a caption and a text for people who cannot see it."
      words={['alternative-text', 'caption', 'decorative']}
      sections={sections}
    >
      <KitSection
        id="when"
        title="When to use a picture"
        text="The component for a picture is the Figure. Use it when the reader understands more with the picture than without it."
      >
        <KitRule
          title="Show what words cannot show"
          text="A place, a person, a thing or a screen is easier to see than to read. A list of facts is not: write it as text or as a Table."
          use="A Table. The reader can select it, a screen reader can read it, and it fits the dark mode."
          avoid="A picture of a table. It is not sharp, and it stays white in the dark mode."
          useExample={
            <div className="images-example">
              <Table head={tableHead} rows={tableRows} caption="Tasks of today" compact />
            </div>
          }
          avoidExample={
            <div className="images-example">
              <Figure
                src={pictureOfTable}
                alt="A table of 3 tasks, each with its agent and its time"
                caption="Tasks of today"
              />
            </div>
          }
        />
        <KitRule
          title="Choose a picture that looks made by a person"
          text="Look for natural light, a little grain and small faults. The interface is quiet, so a loud picture takes all the attention."
          use="Soft light, few colours and visible grain."
          avoid="Strong colours and perfect, shiny shapes, as in a stock picture."
          useExample={
            <div className="images-example">
              <Figure src={hills} alt={hillsAlt} />
            </div>
          }
          avoidExample={
            <div className="images-example">
              <Figure src={glossy} alt="Shiny pink balls on a blue and purple ground" />
            </div>
          }
        />
      </KitSection>
      <KitSection id="size" title="How large it is">
        <p>
          A Figure has no size of its own: it is as wide as the column that you put it in. On a page
          that limits its text, this is <KitValue size="width.measure" /> or less, which holds about
          90 letters in a line.
        </p>
        <p>{`A sharp screen draws 2 dots for each pixel. So save the file 2 times as wide as you show it. For a picture in such a text, that is ${String(sharpWidth)} px.`}</p>
        <KitRule
          title="Keep the picture as wide as its text"
          text="The left and the right edge of the picture and of the text are then on the same line, and the page is calm."
          use="The picture has the full width of the column."
          avoid="A smaller picture leaves an empty space that looks like an error."
          useExample={
            <div className="images-example">
              <p>The path starts at the old road. It goes over the hills and ends at the lake.</p>
              <Figure src={hills} alt={hillsAlt} />
            </div>
          }
          avoidExample={
            <div className="images-example">
              <p>The path starts at the old road. It goes over the hills and ends at the lake.</p>
              <div className="images-narrow">
                <Figure src={hills} alt={hillsAlt} />
              </div>
            </div>
          }
        />
      </KitSection>
      <KitSection
        id="alternative"
        title="Alternative text"
        text="People who cannot see the picture get the alternative text. Ask what the picture is for, then write the text for that job."
      >
        <Table
          head={['The job of the picture', 'What to write in alt', 'Example']}
          rows={jobs}
          caption="What to write in the attribute alt"
          captionHidden
        />
        <KitRule
          title="Say what the reader must see"
          text="Write 1 short sentence. Do not start with “Picture of”, because the screen reader says that it is an image."
          use="The text gives the same information as the picture."
          avoid="The name of the file helps nobody."
          useExample={
            <div className="images-example">
              <Figure src={hills} alt={hillsAlt} />
              <p>
                <code>{`alt="${hillsAlt}"`}</code>
              </p>
            </div>
          }
          avoidExample={
            <div className="images-example">
              <Figure src={hills} alt="hills-final-2.jpg" />
              <p>
                <code>alt="hills-final-2.jpg"</code>
              </p>
            </div>
          }
        />
        <KitRule
          title="Leave the text of a decorative picture empty"
          text="With an empty alt, a screen reader passes over the picture. Do not leave the attribute out: the Figure throws an error when alt is missing."
          use="An empty text for a picture that gives no information."
          avoid="A text that makes a person listen to something with no use."
          useExample={
            <div className="images-example">
              <Figure src={hills} alt="" />
              <p>
                <code>alt=""</code>
              </p>
            </div>
          }
          avoidExample={
            <div className="images-example">
              <Figure src={hills} alt="Decorative line of hills" />
              <p>
                <code>alt="Decorative line of hills"</code>
              </p>
            </div>
          }
        />
      </KitSection>
      <KitSection
        id="caption"
        title="Caption"
        text="Everybody reads the caption, also people who see the picture. Use it for what the picture cannot show: the place, the date, the source."
      >
        <KitRule
          title="Add a fact, do not repeat"
          text="The caption is not the alternative text. The alternative text replaces the picture, and the caption adds to it."
          use="The caption says where and when."
          avoid="The caption says what everybody sees."
          useExample={
            <div className="images-example">
              <Figure
                src={hills}
                alt={hillsAlt}
                caption="The hills north of the city, in December. Picture: Example Archive."
              />
            </div>
          }
          avoidExample={
            <div className="images-example">
              <Figure src={hills} alt={hillsAlt} caption="A picture of hills and the sun." />
            </div>
          }
        />
        <p>
          The Figure puts <KitValue size="space.4" /> between the picture and the caption. It also
          draws the thin border and the round corners, so do not add your own.
        </p>
      </KitSection>
      <KitSection id="modes" title="Light and dark mode">
        <KitRule
          title="Leave the colours of a picture alone"
          text="The border and the caption change with the mode. The picture does not, because its colours are its content."
          use="The same picture in both modes."
          avoid="A picture that CSS inverts in the dark mode."
          useExample={
            <div className="images-modes">
              {modes.map((mode) => (
                <div key={mode} data-mode={mode}>
                  <Figure src={hills} alt={hillsAlt} caption={`The ${mode} mode`} />
                </div>
              ))}
            </div>
          }
          avoidExample={
            <div className="images-modes" data-inverted="">
              {modes.map((mode) => (
                <div key={mode} data-mode={mode}>
                  <Figure src={hills} alt={hillsAlt} caption={`The ${mode} mode`} />
                </div>
              ))}
            </div>
          }
        />
      </KitSection>
      <KitSection id="code" title="Use it in your code">
        <p>If the file has the right size, give its address to the Figure.</p>
        <PageCode code={figureCode} what="the code of a Figure with an address" />
        <p>
          To send a smaller file to a phone, put your own img tag between the tags of the Figure,
          with 2 sizes of the file. The browser takes the one that fits. The border and the corners
          stay the same.
        </p>
        <PageCode code={responsiveCode} what="the code of a Figure with 2 file sizes" />
        <p>
          A chart or your own drawing goes between the tags too. It gets no border, and it needs a
          title of its own.
        </p>
      </KitSection>
    </KitPage>
  );
}
