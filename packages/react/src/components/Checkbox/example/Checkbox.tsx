'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).has('weekly'));
};

export default function CheckboxExample() {
  return (
    <form onSubmit={send}>
      <Checkbox label="Send the report each week" name="weekly" value="yes" defaultChecked />{' '}
      <Checkbox label="Show each price with the tax" name="tax" value="yes" />{' '}
      <Button
        label="Save the report"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
