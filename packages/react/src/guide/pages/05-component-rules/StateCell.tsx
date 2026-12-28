import Button from '../../../components/Button/Button.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import Field from '../../../components/Field/Field.tsx';
import Link from '../../../components/Link/Link.tsx';
import Menu from '../../../components/Menu/Menu.tsx';
import ProgressLog from '../../../components/ProgressLog/ProgressLog.tsx';
import {
  doneSteps,
  menuItems,
  oneStep,
  shownAs,
  type StateName,
  type StatePart,
} from './part-data.ts';

type Props = {
  part: StatePart;
  state: StateName;
};

export default function StateCell({ part, state }: Props) {
  const isLive = state === 'Default';
  const disabled = state === 'Disabled';
  const name = `state-${part}-${state}`;
  const invalid =
    state === 'Invalid' ? { invalidLabel: 'Invalid.', message: 'Write a full address.' } : {};
  const entries = menuItems.map((item) => ({ ...item, disabled }));
  return (
    <div className="rules-state">
      <span>{isLive ? 'Default, try it' : state}</span>
      <div data-part-name={part} data-show={shownAs[state]} inert={!isLive}>
        {part === 'seal' ? (
          <Button
            label="Save"
            sendingLabel="Saving"
            sending={state === 'Sending'}
            seal
            disabled={disabled}
          />
        ) : part === 'quiet' ? (
          <Button label="Cancel" disabled={disabled} />
        ) : part === 'chip' ? (
          <Button label="Errors" variant="chip" pressed={state === 'On'} disabled={disabled} />
        ) : part === 'link' ? (
          <Link href="#states" label="Weekly report" />
        ) : part === 'field' ? (
          <Field label="Email" name={name} value="anna" disabled={disabled} {...invalid} />
        ) : part === 'checkbox' ? (
          <Checkbox label="Send it" name={name} checked={state === 'Checked'} disabled={disabled} />
        ) : part === 'entry' ? (
          <Menu label="More" items={entries} />
        ) : (
          part === 'row' && <ProgressLog {...oneStep} label={`Log, ${state}`} steps={doneSteps} />
        )}
      </div>
    </div>
  );
}
