'use client';

import { useRef, useState, type SubmitEvent } from 'react';
import { flushSync } from 'react-dom';
import Button from '../../../../components/Button/Button.tsx';
import Callout from '../../../../components/Callout/Callout.tsx';
import Card from '../../../../components/Card/Card.tsx';
import ErrorNote from '../../../../components/ErrorNote/ErrorNote.tsx';
import Field from '../../../../components/Field/Field.tsx';
import Select from '../../../../components/Select/Select.tsx';

const days = [
  { value: 'monday', label: 'Monday' },
  { value: 'friday', label: 'Friday' },
];

const focus = (node: HTMLElement | null) => node?.focus();

export default function ReportForm() {
  const [name, setName] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const [state, setState] = useState<'new' | 'sending' | 'error' | 'sent'>('new');
  const form = useRef<HTMLFormElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const sending = state === 'sending';

  const send = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    if (name.trim() === '') {
      flushSync(() => setIsWrong(true));
      form.current?.querySelector<HTMLInputElement>('[name="report"]')?.focus();
      return;
    }
    const body = new FormData(event.currentTarget);
    setState('sending');
    const answer = await fetch('/api/reports', { method: 'POST', body }).catch(() => undefined);
    setState(answer?.ok ? 'sent' : 'error');
  };

  if (state === 'sent')
    return (
      <div tabIndex={-1} ref={focus}>
        <Callout label="The report is made" icon="check">
          <p>The first one comes on the day that you chose.</p>
        </Callout>
      </div>
    );

  return (
    <form noValidate ref={form} onSubmit={(event) => void send(event)}>
      <Card
        title="New weekly report"
        actions={
          <>
            <Button
              label="Create the report"
              value="send"
              seal
              ref={button}
              aria-disabled={sending}
              onClick={() => form.current?.requestSubmit()}
            />
            <span role="status">{sending && 'Sending'}</span>
          </>
        }
      >
        <Field
          label="Name of the report (required)"
          name="report"
          help="The team sees this name in the list."
          required
          value={name}
          onChange={({ target }) => {
            setName(target.value);
            if (target.value.trim() !== '') setIsWrong(false);
          }}
          invalidLabel={isWrong ? 'Invalid.' : undefined}
          message={isWrong ? 'Write a name, so the team can find it.' : undefined}
        />
        <Select label="Day" name="day" options={days} />
        {state === 'error' && (
          <ErrorNote
            errorLabel="Error."
            message="The server did not answer. Your values are still here."
            buttonLabel="Send again"
            onRetry={() => {
              button.current?.focus();
              form.current?.requestSubmit();
            }}
          />
        )}
      </Card>
      <button type="submit" hidden />
    </form>
  );
}
