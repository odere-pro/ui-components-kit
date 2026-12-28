'use client';

import { useState } from 'react';
import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';
import CheckboxGroup from '@odere-pro/ui-components-kit-react/CheckboxGroup';

const stores = [
  { value: 'store-1', label: 'Store 1' },
  { value: 'store-2', label: 'Store 2' },
  { value: 'store-3', label: 'Store 3' },
];

export default function ChooseAll() {
  const [values, setValues] = useState(['store-1']);

  return (
    <>
      <Checkbox
        label="All stores"
        name="all-stores"
        checked={values.length === stores.length}
        indeterminate={values.length > 0 && values.length < stores.length}
        onChange={(_, isOn) => setValues(isOn ? stores.map(({ value }) => value) : [])}
      />
      <CheckboxGroup
        label="Stores in the report"
        name="store"
        options={stores}
        values={values}
        onChange={(_, next) => setValues(next)}
      />
    </>
  );
}
