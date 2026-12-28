import './charts.css';
import BarChart from '../../../components/BarChart/BarChart.tsx';
import BulletChart from '../../../components/BulletChart/BulletChart.tsx';
import Figure from '../../../components/Figure/Figure.tsx';
import Link from '../../../components/Link/Link.tsx';
import LineChart from '../../../components/LineChart/LineChart.tsx';
import List from '../../../components/List/List.tsx';
import ProgressBar from '../../../components/ProgressBar/ProgressBar.tsx';
import StatTiles from '../../../components/StatTiles/StatTiles.tsx';
import KitPage from '../../kit/KitPage.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import PageCode from '../06-icons/PageCode.tsx';
import ChartChoice from './ChartChoice.tsx';
import ManySeries from './ManySeries.tsx';
import SeriesChart from './SeriesChart.tsx';
import { barCode, seriesCode } from './chart-code.ts';
import {
  agents,
  allSteps,
  budgets,
  bulletTexts,
  latency,
  lineTexts,
  runs,
  seriesKeys,
  steps,
  target,
  targetTexts,
  tiles,
  withColours,
} from './chart-data.ts';

const sections = [
  { id: 'choose', title: 'Choose the chart' },
  { id: 'marked', title: 'Mark 1 value' },
  { id: 'target', title: 'Show a target' },
  { id: 'say', title: 'Say what it shows' },
  { id: 'series', title: 'More than 1 series' },
  { id: 'many', title: `More than ${String(seriesKeys.length)} series` },
];
const runTexts = { budget: 'Runs of the day', marked: 'most' };
const few = withColours(agents.slice(0, 3));

export default function ChartsPage() {
  return (
    <KitPage
      title="Charts"
      goal="Start from the question of the reader, pick the chart that answers it, and use colour for the 1 thing to see."
      words={['legend', 'marked-value', 'series', 'target']}
      sections={sections}
    >
      <KitSection
        id="choose"
        title="Choose the chart"
        text="Write the question of the reader first. Each question below has 1 component. If the reader needs each exact number, use a Table and no chart."
      >
        <div className="charts-choices">
          <ChartChoice
            question="Which one is the largest?"
            component="BarChart"
            use="to compare a few groups or days, and point at 1 of them."
            avoid="for more than about 10 bars. The labels get too narrow."
          >
            <BarChart
              title="Friday has the most runs: 64"
              steps={runs}
              marked={4}
              texts={runTexts}
            />
          </ChartChoice>
          <ChartChoice
            question="Does it go up or down?"
            component="LineChart"
            use="for 1 value over time. The dot is the value of now."
            avoid="for groups that have no order, such as 5 cities."
          >
            <LineChart title="Time of a run, s" unit="s" points={latency} texts={lineTexts} />
          </ChartChoice>
          <ChartChoice
            question="Is each value within its target?"
            component="BulletChart"
            use="for a few values with their own unit and their own target."
            avoid="for a value that has no target."
          >
            <BulletChart
              title="The page has too many requests"
              rows={budgets}
              marked={1}
              texts={bulletTexts}
            />
          </ChartChoice>
          <ChartChoice
            question="How much is done?"
            component="ProgressBar"
            use="for work with a known end, such as 12 of 40 files."
            avoid="when you do not know the end. Show a text that says what happens now."
          >
            <ProgressBar value={12} max={40} label="Files" text="12 of 40" />
          </ChartChoice>
          <ChartChoice
            question="What is the number now?"
            component="StatTiles"
            use="for 1 to 4 numbers at the top of a page, each with a value to compare."
            avoid="for a number that nobody acts on."
          >
            <StatTiles tiles={tiles} />
          </ChartChoice>
        </div>
      </KitSection>
      <KitSection
        id="marked"
        title="Mark 1 value"
        text="A chart is grey. Only the value that answers the question has the accent colour and a strong number."
      >
        <KitRule
          title="1 colour, 1 message"
          text="The eye goes to the only coloured bar. When each bar has the colour, no bar is important."
          use="Friday is marked, with a strong number and a word."
          avoid="Each bar has the accent colour. The reader must look for the answer."
          useExample={
            <div className="charts-fill">
              <BarChart
                title="Friday has the most runs: 64"
                steps={runs}
                marked={4}
                texts={runTexts}
              />
            </div>
          }
          avoidExample={
            <div className="charts-fill" data-all-marked="">
              <BarChart title="Runs of each day" steps={runs} marked={4} texts={runTexts} />
            </div>
          }
        />
        <PageCode code={barCode} what="the code of a BarChart with a marked bar" />
        <List
          itemsContent={
            <>
              <li>
                <code>marked</code> is the index of the bar, from 0. Here, 1 is Friday.
              </li>
              <li>
                <code>texts.budget</code> says what each number is. You do not see it: a screen
                reader reads it above the numbers. With a target, it is also the name of the grey
                bars in the Legend.
              </li>
            </>
          }
        />
      </KitSection>
      <KitSection
        id="target"
        title="Show a target"
        text="A target is always a dashed line, so it does not look like a value. A chart with a target adds its own Legend."
      >
        <KitRule
          title="Put the target in the chart"
          text="The reader then sees the distance at once, and does not have to compare 2 numbers. Use a BarChart for steps that add up to 1 total. Use a BulletChart for values with different units."
          use="The total is under the dashed line, and the Legend gives the number of the target."
          avoid="The target is only in a text, so the reader must work it out."
          useExample={
            <div className="charts-fill">
              <BarChart
                title={`All steps take ${String(allSteps)} s, and the target is ${String(target)} s`}
                steps={steps}
                measured={allSteps}
                target={target}
                unit="s"
                texts={targetTexts}
              />
            </div>
          }
          avoidExample={
            <div className="charts-fill">
              <Figure caption={`The target is ${String(target)} s.`}>
                <BarChart
                  title={`All steps take ${String(allSteps)} s`}
                  steps={steps}
                  measured={allSteps}
                  unit="s"
                  texts={{ budget: targetTexts.budget, measured: targetTexts.measured }}
                />
              </Figure>
            </div>
          }
        />
      </KitSection>
      <KitSection
        id="say"
        title="Say what it shows"
        text="Each chart takes a title. A screen reader says it, and then reads the values as a table. Only a LineChart also shows its title on the page."
      >
        <KitRule
          title="Write the answer, not the topic"
          text="To show a sentence to everybody, put the chart in a Figure and give it a caption."
          use="The caption gives the answer."
          avoid="The caption only names the topic."
          useExample={
            <div className="charts-fill">
              <Figure caption="Friday has the most runs. The weekend is quiet.">
                <BarChart
                  title="Friday has the most runs: 64"
                  steps={runs}
                  marked={4}
                  texts={runTexts}
                />
              </Figure>
            </div>
          }
          avoidExample={
            <div className="charts-fill">
              <Figure caption="Runs per day">
                <BarChart title="Runs per day" steps={runs} marked={4} texts={runTexts} />
              </Figure>
            </div>
          }
        />
      </KitSection>
      <KitSection id="series" title="More than 1 series">
        <p>
          {`The library has no chart for more than 1 series yet: a BarChart and a LineChart show 1. If you draw your own, take the ${String(seriesKeys.length)} series colours in their order. The page `}
          <Link href="./?path=/story/guide-04-colour--page" label="Colour" target="_top" /> shows
          them.
        </p>
        <KitRule
          title="Name each colour"
          text="Put a Legend under the chart. A person who does not see colours well, or who prints the page, needs the names."
          use="The Legend has the same order as the colours."
          avoid="3 colours and no names."
          useExample={
            <SeriesChart title="Runs of 3 agents in a week. agent-1 has the most" lines={few} />
          }
          avoidExample={
            <SeriesChart
              title="Runs of 3 agents in a week, with no names on the page"
              lines={few}
              legend={false}
            />
          }
        />
        <PageCode code={seriesCode} what="the code of a series with its Legend" />
        <List
          items={[
            { text: 'The accent colour is not a series colour. Keep it for the marked value.' },
            {
              text: 'A series colour does not show a state. A green line does not mean “done”, and a red one does not mean “error”.',
            },
          ]}
        />
      </KitSection>
      <ManySeries />
    </KitPage>
  );
}
