'use client';

import { useState } from 'react';
import Composer from '@odere-pro/ui-components-kit-react/Composer';

export default function ComposerExample() {
  const [working, setWorking] = useState<string>();
  return (
    <Composer
      label="Reply to the agent"
      placeholder="Reply to the agent"
      sendLabel="Send"
      stopLabel="Stop the agent"
      working={working}
      onSend={(event) => {
        setWorking('agent-2 reads the orders');
        console.log('Send the text to the agent here', event.detail.text);
      }}
      onStop={() => {
        setWorking(undefined);
        console.log('Stop the agent on the server here');
      }}
    />
  );
}
