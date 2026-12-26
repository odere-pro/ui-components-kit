import KitPage from '../../kit/KitPage.tsx';
import KitSection from '../../kit/KitSection.tsx';
import Choose from './Choose.tsx';
import Columns from './Columns.tsx';
import Screens from './Screens.tsx';
import Space from './Space.tsx';

const sections = [
  { id: 'choose', title: 'Choose a layout' },
  { id: 'columns', title: 'Divide the width' },
  { id: 'space', title: 'Set the space between things' },
  { id: 'screens', title: 'Complete screens' },
];

export default function Layout() {
  return (
    <KitPage
      title="Layout"
      goal="This page helps you to put a screen together: choose a layout, divide the width, set the space, and see the result on a desktop and on a phone."
      words={['agent', 'gap', 'lead', 'mesh', 'part', 'seal', 'section', 'slot']}
      sections={sections}
    >
      <KitSection
        id="choose"
        title="Choose a layout"
        text="Start each page from 1 of 2 layouts. The Frame is for a screen where people work. The DocLayout is for a text that people read. Each one makes the navigation column, the space at the sides and the change to a phone for you."
      >
        <Choose />
      </KitSection>
      <KitSection
        id="columns"
        title="Divide the width"
        text="The grid has 13 columns of the same width. You never see the columns. They only help you to choose widths that look right together."
      >
        <Columns />
      </KitSection>
      <KitSection
        id="space"
        title="Set the space between things"
        text="Each space on a screen is 1 of 9 sizes. Do not type a number of pixels. Ask how much 2 things belong together, and take the size from the list."
      >
        <Space />
      </KitSection>
      <KitSection
        id="screens"
        title="Complete screens"
        text="These are real pages, not pictures. A page that is smaller than its real size is only to look at. Open it alone to click and type in it."
      >
        <Screens />
      </KitSection>
    </KitPage>
  );
}
