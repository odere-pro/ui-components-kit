'use client';

import { useState, type SubmitEvent } from 'react';
import { add16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export default function ButtonExample() {
  const [sending, setSending] = useState(false);
  const save = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    console.log('Send the name to the server here');
    setTimeout(() => setSending(false), 2000);
  };
  return (
    <>
      <Button label="Save the report" seal onClick={() => console.log('Save the report here')} />{' '}
      <Button label="Add a store">
        <Icon svg={add16} />
      </Button>{' '}
      <Button label="Add a store" iconAlone>
        <Icon svg={add16} />
      </Button>
      <form onSubmit={save}>
        <Field label="Name of the store" name="store" required />
        <Button label="Save the name" sendingLabel="Saving the name" sending={sending} submit />
      </form>
    </>
  );
}
