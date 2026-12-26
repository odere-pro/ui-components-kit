'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Select from '@odere-pro/ui-components-kit-react/Select';

export default function SelectExample() {
  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('store'));
  };

  return (
    <form onSubmit={send}>
      <Select
        label="Store (required)"
        name="store"
        options={[
          { value: '', label: 'Choose a store' },
          { value: 'north', label: 'North' },
          { value: 'south', label: 'South' },
        ]}
        help="The report counts the orders of this store."
        required
      />
      <Button
        label="Save the store"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
