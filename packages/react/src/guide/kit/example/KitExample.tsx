import { copy16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../../components/Button/Button.tsx';
import Dialog from '../../../components/Dialog/Dialog.tsx';
import Icon from '../../../Icon.tsx';
import KitContrast from '../KitContrast.tsx';
import KitContrastHelp from '../KitContrastHelp.tsx';
import KitCopy from '../KitCopy.tsx';
import KitInspect from '../KitInspect.tsx';
import KitPage from '../KitPage.tsx';
import KitRule from '../KitRule.tsx';
import KitSection from '../KitSection.tsx';
import KitSwatch from '../KitSwatch.tsx';
import KitValue from '../KitValue.tsx';

const sections = [
  { id: 'inspect', title: 'Inspect a component' },
  { id: 'swatches', title: 'Colours that you can copy' },
  { id: 'contrast', title: 'Contrast' },
  { id: 'values', title: 'Values in a sentence' },
  { id: 'rules', title: 'Use and do not use' },
];

export default function KitExample() {
  return (
    <KitPage
      title="Guide kit"
      goal="This page helps you to write a page of the guide: it shows each tool with a live example."
      words={[
        'token',
        'seal',
        'quiet-button',
        'wash',
        'contrast',
        'padding',
        'gap',
        'theme',
        'mode',
      ]}
      sections={sections}
    >
      <KitSection
        id="inspect"
        title="Inspect a component"
        text="Point at a piece to see its size and the space around it. The numbers are in px. The component still works: you can click it and use the keyboard."
      >
        <KitInspect label="A dialog with 2 buttons">
          <Dialog
            id="kit-dialog"
            title="Delete the run?"
            text="The run and its log leave the history. You cannot undo this."
            confirmLabel="Delete the run"
            cancelLabel="Cancel"
            destructive
            open
          />
        </KitInspect>
      </KitSection>
      <KitSection
        id="swatches"
        title="Colours that you can copy"
        text="Click a colour to copy its code. Click the button under it to copy the CSS variable. The codes change with the theme and the mode of the page."
      >
        <div className="kit-swatches">
          <KitSwatch colour="seal" note="The most important button of a page." />
          <KitSwatch colour="text" name="Text" note="All text and headings." />
          <KitSwatch
            colour="fill-quiet"
            note="The fill of a normal button. You see the page through it."
          />
          <KitSwatch colour="agent-error-wash" />
        </div>
        <p>
          In a sentence: the page is <KitSwatch colour="page" small /> and a card is{' '}
          <KitSwatch colour="surface" small />.
        </p>
      </KitSection>
      <KitSection id="contrast" title="Contrast">
        <KitContrastHelp />
        <div>
          <KitContrast text="text" ground="page" pair="Text on the page" />
          <KitContrast text="on-seal" ground="seal" pair="The label of the seal button" />
          <KitContrast text="text" ground="fill-quiet" pair="The label of a quiet button" />
          <KitContrast text="subtle" ground="page" pair="The edge of a field" use="mark" />
          <KitContrast
            text="line"
            ground="page"
            pair="The line colour as the edge of a field: do not do this"
            use="mark"
          />
        </div>
      </KitSection>
      <KitSection id="values" title="Values in a sentence">
        <p>
          Put <KitValue size="space.3" named /> between 2 buttons, and{' '}
          <KitValue size="space.5" named /> above them.
        </p>
        <KitCopy value="copy" label="Copy the icon name">
          <Icon svg={copy16} />
        </KitCopy>
      </KitSection>
      <KitSection id="rules" title="Use and do not use">
        <KitRule
          title="One seal button"
          text="The seal shows the user where to go next. With 2 seal buttons, the user must stop and choose."
          use="One seal button for the main action. The other buttons are quiet."
          avoid="Two seal buttons next to each other."
          useExample={
            <div className="kit-row">
              <Button label="Copy">
                <Icon svg={copy16} />
              </Button>
              <Button label="Save" seal />
            </div>
          }
          avoidExample={
            <div className="kit-row">
              <Button label="Cancel" seal />
              <Button label="Save" seal />
            </div>
          }
        />
      </KitSection>
    </KitPage>
  );
}
