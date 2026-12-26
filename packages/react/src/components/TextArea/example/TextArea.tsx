'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import TextArea from '@odere-pro/ui-components-kit-react/TextArea';

export default function TextAreaExample() {
  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).get('reason'));
  };

  return (
    <form onSubmit={send}>
      <TextArea
        label="Reason (required)"
        name="reason"
        help="The team reads it with the change."
        required
      />
      <Button
        label="Send the reason"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
