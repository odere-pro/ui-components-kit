'use client';

import { useState } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Field from '@odere-pro/ui-components-kit-react/Field';

export default function FilledByAgent() {
  const [boxes, setBoxes] = useState('');
  const [filledLabel, setFilledLabel] = useState('');
  const [status, setStatus] = useState('');

  const change = (value: string) => {
    setBoxes(value);
    setFilledLabel('');
  };

  const fill = () => {
    setBoxes('7');
    setFilledLabel('Filled by agent-2');
    setStatus('Agent-2 filled 1 field. Read it before you save.');
  };

  return (
    <form style={{ display: 'grid', gap: 'var(--ui-space-5)' }}>
      <Field
        label="Boxes"
        name="boxes"
        type="number"
        value={boxes}
        onChange={(event) => change(event.target.value)}
        filledLabel={filledLabel}
        help="16 boxes fit in the van."
      />
      <div>
        <Button label="Let agent-2 fill the form" onClick={fill} />
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
