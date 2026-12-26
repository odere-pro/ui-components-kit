'use client';

import { useState, type SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';

export default function FieldExample() {
  const [store, setStore] = useState('store 1');
  const [message, setMessage] = useState<string>();

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isCorrect = /^[\w-]+$/.test(store);
    setMessage(isCorrect ? undefined : 'Write a store name with no spaces. Use a hyphen.');
    if (isCorrect) console.log('Send to the server here', store);
    else event.currentTarget.querySelector('input')?.focus();
  };

  return (
    <form noValidate onSubmit={send}>
      <Field
        label="Store name (required)"
        name="store"
        value={store}
        onChange={(event) => setStore(event.target.value)}
        help="Letters, numbers and hyphens"
        invalidLabel="Invalid."
        message={message}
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
