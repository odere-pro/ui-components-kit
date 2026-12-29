'use client';

import './form.css';
import Button from '../../../components/Button/Button.tsx';
import Callout from '../../../components/Callout/Callout.tsx';
import Card from '../../../components/Card/Card.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import CheckboxGroup from '../../../components/CheckboxGroup/CheckboxGroup.tsx';
import ErrorNote from '../../../components/ErrorNote/ErrorNote.tsx';
import Field from '../../../components/Field/Field.tsx';
import Select from '../../../components/Select/Select.tsx';
import { bindForm } from './form.ts';
import { content, days, emailField, formStates, nameField } from './form-data.ts';
import { useRoot, useShown } from '../../../use-root.ts';

export default function GuideForm() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindForm);
  return (
    <div className="guide-form" data-guide-form="" ref={ref}>
      <div className="guide-form-test" data-form-test="" hidden>
        <Checkbox label="Test: the server does not answer" name="refuse" />
        <span>This is not part of the form.</span>
      </div>
      <div>
        <form noValidate>
          <Card
            title="New weekly report"
            actions={
              <>
                <Button label="Create the report" sendingLabel="Sending" submit seal hidden />
                <span className="guide-form-status" role="status" data-form-status="" />
              </>
            }
          >
            <Field {...nameField} />
            <Field {...emailField} />
            <Select label="Day" name="day" options={days} help="The report comes in the morning." />
            <CheckboxGroup
              label="What it holds"
              name="content"
              options={content}
              values={['open']}
            />
            <div data-form-error="" hidden>
              <ErrorNote
                errorLabel="Error."
                message="The server did not answer, so the report is not made. Your values are still here."
                buttonLabel="Send again"
              />
            </div>
          </Card>
        </form>
        <div data-form-sent="" tabIndex={-1} hidden>
          <Callout label="The report is made" icon="check">
            <p>The first one comes on the day that you chose.</p>
          </Callout>
          <Button label="Create one more" value="again" />
        </div>
      </div>
      <div className="guide-form-side">
        <div role="status">
          {formStates.map(({ id, title }, index) => (
            <h3 key={id} data-form-state={id} hidden={index > 0}>
              {title}
            </h3>
          ))}
        </div>
        {formStates.map(({ id, shows, why, app }, index) => (
          <dl key={id} data-form-state={id} hidden={index > 0}>
            <div>
              <dt>What shows</dt>
              <dd>{shows}</dd>
            </div>
            <div>
              <dt>Why</dt>
              <dd>{why}</dd>
            </div>
            <div>
              <dt>What your app does</dt>
              <dd>{app}</dd>
            </div>
          </dl>
        ))}
      </div>
    </div>
  );
}
