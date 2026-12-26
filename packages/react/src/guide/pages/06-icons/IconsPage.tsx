import {
  arrowUndo16,
  copy16,
  delete16,
  edit16,
  iconSizes,
  play16,
  play20,
} from '@odere-pro/ui-components-kit-icons';
import AppNav from '../../../components/AppNav/AppNav.tsx';
import Button from '../../../components/Button/Button.tsx';
import List from '../../../components/List/List.tsx';
import KitPage from '../../kit/KitPage.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import IconSet from './IconSet.tsx';
import PageCode from './PageCode.tsx';
import { menuCode, slotCode } from './icon-code.ts';
import Icon from '../../../Icon.tsx';

const sections = [
  { id: 'find', title: 'Find an icon' },
  { id: 'sizes', title: 'Choose the size' },
  { id: 'names', title: 'Give it a name' },
  { id: 'code', title: 'Use it in your code' },
];
const pages = [
  { label: 'Runs', href: '#sizes', icon: 'play', current: true },
  { label: 'Files', href: '#sizes', icon: 'folder' },
  { label: 'Settings', href: '#sizes', icon: 'settings' },
];

export default function IconsPage() {
  return (
    <KitPage
      title="Icons"
      goal="Find the icon for a job, put it in at the right size, and give it a name that a screen reader can say."
      words={['accessible-name', 'icon-name', 'large-button']}
      sections={sections}
    >
      <KitSection
        id="find"
        title="Find an icon"
        text="Each icon has 1 job, so it means the same on each screen. Look for the job, then click the name to copy it."
      >
        <IconSet />
      </KitSection>
      <KitSection
        id="sizes"
        title="Choose the size"
        text="An icon has 2 sizes. Each size is its own drawing, so its thin lines stay sharp."
      >
        <div className="icons-sizes">
          <div>
            <h3>{`${String(iconSizes.sm)} px, next to a text`}</h3>
            <p>In a normal button, in a field and in a menu entry.</p>
            <div className="icons-row">
              <Button label="Edit">
                <Icon svg={edit16} />
              </Button>
              <Button label="Undo">
                <Icon svg={arrowUndo16} />
              </Button>
            </div>
          </div>
          <div>
            <h3>{`${String(iconSizes.md)} px, where the icon leads`}</h3>
            <p>In a large button and in the page list at the side of an app.</p>
            <Button label="Start a run" large>
              <Icon svg={play20} />
            </Button>
            <div className="icons-side">
              <AppNav label="Pages of the example" menuLabel="List of pages" items={pages} />
            </div>
          </div>
        </div>
        <KitRule
          title="Do not scale an icon"
          text="A scaled icon gets lines that are too thick, and it pushes the text away. Import the drawing of the right size."
          use={`The ${iconSizes.sm} px drawing in a normal button.`}
          avoid="The same drawing, made larger with CSS."
          useExample={
            <Button label="Delete" inert>
              <Icon svg={delete16} />
            </Button>
          }
          avoidExample={
            <div className="icons-scaled" inert>
              <Button label="Delete">
                <Icon svg={delete16} />
              </Button>
            </div>
          }
        />
      </KitSection>
      <KitSection
        id="names"
        title="Give it a name"
        text="A screen reader cannot say a drawing. Each button needs a text, also an icon alone."
      >
        <KitRule
          title="Icon and text first"
          text="An icon with a text is the clearest button. Use an icon alone only where the space is small and the icon is well known, such as copy or close."
          use="The text says what happens. The icon helps the eye to find it."
          avoid="3 icons that the user must guess."
          useExample={
            <div className="icons-row" inert>
              <Button label="Run again">
                <Icon svg={play16} />
              </Button>
              <Button label="Edit">
                <Icon svg={edit16} />
              </Button>
            </div>
          }
          avoidExample={
            <div className="icons-row" inert>
              <Button label="Run again" iconAlone>
                <Icon svg={play16} />
              </Button>
              <Button label="Edit" iconAlone>
                <Icon svg={edit16} />
              </Button>
              <Button label="Undo" iconAlone>
                <Icon svg={arrowUndo16} />
              </Button>
            </div>
          }
        />
        <KitRule
          title="An icon alone still has a label"
          text="Set the prop iconAlone, and keep the prop label. The eye does not see the label, but it is the accessible name of the button."
          use={'label="Copy the link" iconAlone'}
          avoid="A button that you write yourself, with only an icon in it."
          useExample={
            <div className="icons-spoken">
              <Button label="Copy the link" iconAlone inert>
                <Icon svg={copy16} />
              </Button>
              <p>The screen reader says: “Copy the link, button”</p>
            </div>
          }
          avoidExample={
            <div className="icons-spoken">
              <span className="ui-button" data-icon-alone="" aria-hidden="true">
                <Icon svg={copy16} />
              </span>
              <p>The screen reader says: “Button”</p>
            </div>
          }
        />
      </KitSection>
      <KitSection id="code" title="Use it in your code">
        <p>
          To put an icon in a button, import its drawing. The import is the icon name in camelCase,
          then the size: <code>share_ios</code> gives <code>shareIos16</code> and{' '}
          <code>shareIos20</code>.
        </p>
        <PageCode code={slotCode} what="the code of a button with an icon" />
        <p>A Menu and an AppNav take the icon name itself, as you copied it. They pick the size.</p>
        <PageCode code={menuCode} what="the code of a menu with icons" />
        <List
          itemsContent={
            <>
              <li>
                The button puts <KitValue size="space.3" /> between the icon and its text, or{' '}
                <KitValue size="space.4" /> when it is large. Do not add a space yourself.
              </li>
              <li>An icon takes its colour from the text around it. Do not give it a colour.</li>
              <li>
                The drawings hide themselves from a screen reader, so it does not say the same thing
                2 times.
              </li>
            </>
          }
        />
      </KitSection>
    </KitPage>
  );
}
