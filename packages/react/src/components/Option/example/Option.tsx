'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';
import Option from '@odere-pro/ui-components-kit-react/Option';

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).get('place'));
};

export default function OptionExample() {
  return (
    <form onSubmit={send}>
      <fieldset>
        <legend>Where the order goes</legend>
        <Option label="To the store" name="place" value="store" defaultChecked />{' '}
        <Option label="To another address" name="place" value="address" />{' '}
        <Field label="Address" name="address" autocomplete="street-address" />
      </fieldset>{' '}
      <Button
        label="Save the place"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
