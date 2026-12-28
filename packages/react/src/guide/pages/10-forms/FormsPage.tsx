import Button from '../../../components/Button/Button.tsx';
import Card from '../../../components/Card/Card.tsx';
import Field from '../../../components/Field/Field.tsx';
import List from '../../../components/List/List.tsx';
import KitInspect from '../../kit/KitInspect.tsx';
import KitPage from '../../kit/KitPage.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import CodeBlock from '../11-reading-progress/CodeBlock.tsx';
import AgentField from './AgentField.tsx';
import ChoiceSection from './ChoiceSection.tsx';
import GuideForm from './GuideForm.tsx';
import formCode from './example/ReportForm.tsx?raw';

const sections = [
  { id: 'form', title: 'A complete form' },
  { id: 'choices', title: 'Which control for which value' },
  { id: 'label', title: 'Label and help text' },
  { id: 'check', title: 'When to check, and what an error says' },
  { id: 'button', title: 'The button' },
  { id: 'space', title: 'The space between fields' },
  { id: 'agent', title: 'A field that an agent fills' },
  { id: 'code', title: 'A form to copy' },
];
const branch = { label: 'Branch', name: 'branch', value: 'agent/docs move' };

export default function FormsPage() {
  return (
    <KitPage
      title="Forms"
      goal="This page helps you to build a form that people can fill in, correct and send without help."
      words={['agent', 'callout', 'help-text', 'invalid', 'padding', 'quiet-button', 'seal']}
      sections={sections}
    >
      <KitSection
        id="form"
        title="A complete form"
        text="Try it. Press “Create the report” with empty fields to see the errors. Then fill them in and send. The text with the form follows what you do."
      >
        <p>
          A proposal, until the design rules say more: how a form looks while it sends and after,
          the place of its buttons, and a field that an agent fills.
        </p>
        <GuideForm />
      </KitSection>
      <ChoiceSection />
      <KitSection id="label" title="Label and help text">
        <KitRule
          title="Put the label above the field"
          text="The label must stay on the screen after the user has filled in the field. The Field does this for you, and it has no placeholder on purpose: a placeholder goes away when the user writes."
          use="The label is above the field, so the value has a meaning."
          avoid="No label. Are these 38 orders, stores or euros?"
          useExample={
            <div className="forms-example" inert>
              <Field label="Open orders" name="use-label" value="38" />
            </div>
          }
          avoidExample={
            <div className="forms-example forms-no-label" inert>
              <Field label="Open orders" name="avoid-label" value="38" />
            </div>
          }
        />
        <KitRule
          title="Say in the label that a field is required"
          text="Write “(required)” in the label. A star needs an explanation, and a colour says nothing to a person who cannot see it."
          use="The word is in the label, and the prop required is on."
          avoid="A star that the user must know."
          useExample={
            <div className="forms-example" inert>
              <Field label="Name (required)" name="use-name" required />
            </div>
          }
          avoidExample={
            <div className="forms-example" inert>
              <Field label="Name *" name="avoid-name" />
            </div>
          }
        />
        <KitRule
          title="Help before the mistake"
          text="The help text is under the field. Write there what the value must look like, or where it shows. Leave it out when the label says enough."
          use="The rule for the value, before the user writes."
          avoid="The same words as the label. They cost time and help nobody."
          useExample={
            <div className="forms-example" inert>
              <Field label="Branch" name="use-branch" help="Letters, numbers and hyphens" />
            </div>
          }
          avoidExample={
            <div className="forms-example" inert>
              <Field label="Branch" name="avoid-branch" help="Write the branch here" />
            </div>
          }
        />
      </KitSection>
      <KitSection id="check" title="When to check, and what an error says">
        <List
          numbered
          items={[
            { text: 'Do not check while the user writes for the first time.' },
            { text: 'Check all fields when the user sends the form.' },
            { text: 'Show a message at each invalid field, and move the focus to the first one.' },
            {
              text: 'From now on, check an invalid field at each key. The message goes away when the value is correct.',
            },
            { text: 'Check on the server too. A check in the browser only helps the user.' },
          ]}
        />
        <KitRule
          title="Say what to do"
          text="Write what is wrong and how to correct it, in 1 or 2 short sentences. The Field puts the word “Invalid.” and an icon in front of it, so the colour is never the only sign."
          use="The user knows the reason and the next step."
          avoid="The user knows only that something is wrong."
          useExample={
            <div className="forms-example" inert>
              <Field
                {...branch}
                invalidLabel="Invalid."
                message="A branch name has no spaces. Use a hyphen."
              />
            </div>
          }
          avoidExample={
            <div className="forms-example" inert>
              <Field {...branch} invalidLabel="Invalid." message="Check this field." />
            </div>
          }
        />
      </KitSection>
      <KitSection id="button" title="The button">
        <KitRule
          title="One seal button, named after what it does"
          text="The seal button sends the form. Start its label with a verb, so the user knows what comes. All other buttons are quiet."
          use="1 seal button. Its label says what happens."
          avoid="2 seal buttons, and labels that do not say what happens."
          useExample={
            <div className="kit-row" inert>
              <Button label="Cancel" />
              <Button label="Create the report" seal />
            </div>
          }
          avoidExample={
            <div className="kit-row" inert>
              <Button label="OK" seal />
              <Button label="Submit" seal />
            </div>
          }
        />
        <p>
          Do not disable the button while fields are empty. A disabled button does not say what is
          missing. Let the user press it, and then show the messages.
        </p>
      </KitSection>
      <KitSection id="space" title="The space between fields">
        <p>
          Fields in a Card are <KitValue size="space.4" named /> apart, and in a Dialog{' '}
          <KitValue size="space.5" named />. The Card sets this space, so you write no CSS for it.
          The label is <KitValue size="space.3" named /> above its field, and the help text{' '}
          <KitValue size="space.2" named /> under it. So each label is closer to its own field than
          to the next one.
        </p>
        <KitInspect label="Card with 2 fields">
          <Card title="New branch" actions={<Button label="Create the branch" seal />}>
            <Field label="Branch" name="space-branch" help="Letters, numbers and hyphens" />
            <Field label="Folder" name="space-folder" />
          </Card>
        </KitInspect>
      </KitSection>
      <KitSection
        id="agent"
        title="A field that an agent fills"
        text="An agent can write a value for the user. Press the button to see it. The user must see 3 things: that the agent works, that the text comes from an agent, and that they can change it."
      >
        <AgentField />
        <List
          items={[
            {
              text: 'While it works, the field has an aura, and an AgentState under it says what the agent does.',
            },
            { text: 'After it, a ProvenanceBadge says who wrote the text.' },
            {
              text: 'When the user changes the text, the badge goes away. The text now belongs to the user.',
            },
            { text: 'The agent never sends the form. Only the user presses the seal button.' },
          ]}
        />
      </KitSection>
      <KitSection
        id="code"
        title="A form to copy"
        text="Change /api/reports to the address of your server, and check the values there too. The form keeps its values when the server does not answer."
      >
        <CodeBlock code={formCode} what="A form with a check" file="ReportForm.tsx" />
        <List
          items={[
            {
              text: 'The Button has the prop submit, so a press and the Enter key send the form. While the app sends, it shows its sendingLabel and ignores each press.',
            },
            {
              text: 'The Field shows a message when it gets the prop message, and undefined takes it away. The prop message needs the prop invalidLabel.',
            },
          ]}
        />
      </KitSection>
    </KitPage>
  );
}
