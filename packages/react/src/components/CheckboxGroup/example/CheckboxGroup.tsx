'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import CheckboxGroup from '@odere-pro/ui-components-kit-react/CheckboxGroup';

const stores = [
  { value: 'store-1', label: 'Store 1' },
  { value: 'store-2', label: 'Store 2' },
  { value: 'store-3', label: 'Store 3' },
];

const needOne = (form: HTMLFormElement) => {
  const check = () => {
    const hasStore = new FormData(form).has('store');
    form.querySelector('input')?.setCustomValidity(hasStore ? '' : 'Choose 1 store or more.');
  };
  check();
  form.addEventListener('change', check);
  return () => form.removeEventListener('change', check);
};

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).getAll('store'));
};

export default function CheckboxGroupExample() {
  return (
    <form onSubmit={send} ref={needOne}>
      <CheckboxGroup
        label="Stores in the report (1 or more)"
        name="store"
        options={stores}
        defaultValues={['store-1']}
      />{' '}
      <Button
        label="Save the stores"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
