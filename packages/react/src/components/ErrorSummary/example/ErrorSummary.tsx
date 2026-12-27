'use client';

import { useState, type SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import ErrorSummary from '@odere-pro/ui-components-kit-react/ErrorSummary';
import Field from '@odere-pro/ui-components-kit-react/Field';

const checks = [
  { name: 'shop', field: 'Name', message: 'Give the store a name.' },
  { name: 'email', field: 'Email address', message: 'Write the full address, with an @.' },
];

export default function ErrorSummaryExample() {
  const [invalid, setInvalid] = useState<typeof checks>([]);
  const messageOf = (name: string) => invalid.find((check) => check.name === name)?.message;

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = checks.filter(({ name }) => {
      const control = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
      return control?.validity.valid === false;
    });
    setInvalid(found);
    if (found.length === 0) console.log('Send to the server here', new FormData(form));
  };

  return (
    <form style={{ display: 'grid', gap: 'var(--ui-space-5)' }} noValidate onSubmit={send}>
      <ErrorSummary
        label={`Error: ${invalid.length} ${invalid.length === 1 ? 'field needs' : 'fields need'} a change`}
        errors={invalid.map(({ name, field, message }) => ({ name, text: `${field}: ${message}` }))}
      />
      <Field
        label="Name (required)"
        name="shop"
        invalidLabel="Invalid."
        message={messageOf('shop')}
        required
      />
      <Field
        label="Email address (required)"
        name="email"
        type="email"
        autocomplete="email"
        help="The store gets each report here."
        invalidLabel="Invalid."
        message={messageOf('email')}
        required
      />
      <div>
        <Button
          label="Save the store"
          seal
          onClick={(event) => event.currentTarget.form?.requestSubmit()}
        />
      </div>
    </form>
  );
}
