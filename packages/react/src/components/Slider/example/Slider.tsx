'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Slider from '@odere-pro/ui-components-kit-react/Slider';

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', Number(new FormData(event.currentTarget).get('share')));
};

export default function SliderExample() {
  return (
    <form onSubmit={send}>
      <Slider
        label="Orders to check"
        name="share"
        defaultValue={25}
        step={5}
        valueLabel="{value}%"
        help="A larger share takes more time."
      />{' '}
      <Button
        label="Save the share"
        seal
        onClick={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </form>
  );
}
