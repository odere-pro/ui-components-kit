'use client';

import type { ChangeEvent } from 'react';
import MultiSelect from '@odere-pro/ui-components-kit-react/MultiSelect';

const filter = (event: ChangeEvent<HTMLFormElement>) =>
  console.log('Filter the report here', new FormData(event.currentTarget).getAll('store'));

export default function MultiSelectExample() {
  return (
    <form onChange={filter}>
      <MultiSelect
        label="Stores"
        name="store"
        options={[
          { value: 'north', label: 'North' },
          { value: 'south', label: 'South' },
          { value: 'east', label: 'East' },
        ]}
        defaultValues={['north', 'south']}
        noneLabel="No store"
        countLabel="{count} stores"
      />
    </form>
  );
}
