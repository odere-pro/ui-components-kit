'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import FileField from '@odere-pro/ui-components-kit-react/FileField';

export default function FileFieldExample() {
  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).getAll('orders'));
  };

  return (
    <form method="post" encType="multipart/form-data" onSubmit={send}>
      <FileField
        label="List of the orders (required)"
        name="orders"
        accept=".csv,text/csv"
        help="A CSV file of 5 MB or less"
        required
      />
      <Button
        label="Send the list"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
