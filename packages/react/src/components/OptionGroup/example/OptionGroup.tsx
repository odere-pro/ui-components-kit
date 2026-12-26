'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import OptionGroup from '@odere-pro/ui-components-kit-react/OptionGroup';

const rhythms = [
  { value: 'day', label: 'Each day' },
  { value: 'week', label: 'Each week' },
  { value: 'month', label: 'Each month', disabled: true },
];

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).get('rhythm'));
};

export default function OptionGroupExample() {
  return (
    <form onSubmit={send}>
      <OptionGroup
        label="Send the report (required)"
        name="rhythm"
        options={rhythms}
        help="The report comes at 08:00."
        required
      />{' '}
      <Button
        label="Save the report"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
