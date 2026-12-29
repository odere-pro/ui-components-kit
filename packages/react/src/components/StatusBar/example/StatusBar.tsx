'use client';

import { useState } from 'react';
import StatusBar from '@odere-pro/ui-components-kit-react/StatusBar';

export default function StatusBarExample() {
  const [isLogOpen, setLogOpen] = useState(false);
  return (
    <>
      <p hidden={!isLogOpen}>The last import has 120 files.</p>
      <StatusBar
        label="State of the app"
        items={[
          { label: '3 imports run' },
          { label: 'Sync stopped', href: '/sync', tone: 'fail' },
          { label: 'Log', value: 'log', expanded: isLogOpen },
          { label: 'Version 2.4', end: true },
        ]}
        onChooseItem={() => setLogOpen((isOpen) => !isOpen)}
      />
    </>
  );
}
