import KitPage from '../../kit/KitPage.tsx';
import KitSection from '../../kit/KitSection.tsx';
import LiveScreen from '../02-layout/LiveScreen.tsx';
import Markdown from '../../../components/Markdown/Markdown.tsx';
import { texts } from '../02-layout/code.ts';
import { roleCode } from './role-code.ts';
import Roles from './Roles.tsx';
import Rules from './Rules.tsx';

const DESKTOP = 1280;
const PHONE = 390;
const sections = [
  { id: 'roles', title: 'All type roles' },
  { id: 'example', title: 'The roles on 1 page' },
  { id: 'rules', title: 'Rules for text' },
];

export default function Fonts() {
  return (
    <KitPage
      title="Fonts"
      goal="This page helps you to give each text its size and weight: find the job of the text, then take the type role for that job."
      words={['caption', 'lead', 'mesh', 'type-role']}
      sections={sections}
    >
      <KitSection
        id="roles"
        title="All type roles"
        text="A component sets the type role for you. You need this list when you write your own markup. Do not choose a size because it looks nice. Read what the role is for, and take the one that fits."
      >
        <div className="fonts-group">
          <h3>A role is 4 variables</h3>
          <p>
            Set the size, the line height, the weight and the letter spacing together. They have the
            same name with another end. This is the role Lead. The button of each role below copies
            its 4 lines.
          </p>
          <Markdown text={roleCode} texts={texts} idPrefix="role-code-" />
        </div>
        <Roles />
      </KitSection>
      <KitSection
        id="example"
        title="The roles on 1 page"
        text="The name of the role stands next to each text. You see how large the steps are: the reader knows what is a title and what is a detail without a colour or a line."
      >
        <LiveScreen
          story="guide-03-fonts-example--page"
          label="A document with the name of each type role"
          width={DESKTOP}
          phoneWidth={PHONE}
        />
      </KitSection>
      <KitSection id="rules" title="Rules for text">
        <Rules />
      </KitSection>
    </KitPage>
  );
}
