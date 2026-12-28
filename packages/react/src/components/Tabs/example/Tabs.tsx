'use client';

import { useState } from 'react';
import Tabs from '@odere-pro/ui-components-kit-react/Tabs';

export default function TabsExample() {
  const [current, setCurrent] = useState('facts');
  return (
    <>
      <Tabs
        label="Views of the product"
        items={[
          { value: 'facts', label: 'Facts', panel: 'facts' },
          { value: 'stock', label: 'Stock', panel: 'stock', count: '3' },
          { value: 'history', label: 'History', panel: 'history' },
        ]}
        current={current}
        onChooseTab={(event) => setCurrent(event.detail.value)}
      />
      <section id="facts">
        <p>The lamp is 40 cm high and has a cable of 2 m.</p>
      </section>
      <section id="stock">
        <p>3 stores have the lamp now.</p>
      </section>
      <section id="history">
        <p>The price changed on 1 March.</p>
      </section>
    </>
  );
}
