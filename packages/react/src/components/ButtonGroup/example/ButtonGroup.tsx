'use client';

import { useState } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import ButtonGroup from '@odere-pro/ui-components-kit-react/ButtonGroup';

const columns = [
  { value: 'store', label: 'Store', shown: true },
  { value: 'day', label: 'Day', shown: false },
  { value: 'total', label: 'Total', shown: true },
];

export default function ButtonGroupExample() {
  const [pressed, setPressed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(columns.map(({ value, shown }) => [value, shown])),
  );
  return (
    <>
      <ButtonGroup label="Actions of the report">
        <Button label="Send the report" seal />
        <Button label="Save a draft" />
        <Button label="Cancel" />
      </ButtonGroup>

      <ButtonGroup label="Columns of the table">
        {columns.map(({ value, label }) => (
          <Button
            key={value}
            label={label}
            value={value}
            pressed={pressed[value] === true}
            onClick={() => {
              const shown = pressed[value] !== true;
              setPressed({ ...pressed, [value]: shown });
              console.log('Show or hide the column here', value, shown);
            }}
          />
        ))}
      </ButtonGroup>
    </>
  );
}
