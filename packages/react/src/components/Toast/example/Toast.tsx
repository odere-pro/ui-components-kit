'use client';

import { useState } from 'react';
import { arrowUndo16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import Toast from '@odere-pro/ui-components-kit-react/Toast';

export default function ToastExample() {
  const [message, setMessage] = useState<string>();
  return (
    <>
      <Button label="Close the order" onClick={() => setMessage('Order closed')} />
      <Toast
        message={message}
        actionLabel={message === undefined ? undefined : 'Undo'}
        closeLabel="Close the message"
        onAction={() => {
          setMessage(undefined);
          console.log('Open the order again on the server here');
        }}
        onDismiss={() => setMessage(undefined)}
        buttonIcon={<Icon svg={arrowUndo16} />}
      />
    </>
  );
}
