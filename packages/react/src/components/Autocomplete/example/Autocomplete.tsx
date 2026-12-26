'use client';

import type { SubmitEvent } from 'react';
import Autocomplete from '@odere-pro/ui-components-kit-react/Autocomplete';

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).get('city'));
};

export default function AutocompleteExample() {
  return (
    <form onSubmit={send}>
      <Autocomplete
        label="City"
        name="city"
        options={['Göteborg', 'Malmö', 'Stockholm', 'Uppsala']}
        emptyLabel="No city of the list matches."
        countLabel="Cities in the list: {count}"
        optionsOnly
        invalidLabel="Invalid."
        unknownMessage="Choose a city of the list."
      />
    </form>
  );
}
