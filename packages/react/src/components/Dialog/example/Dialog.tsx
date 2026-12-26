'use client';

import Button from '@odere-pro/ui-components-kit-react/Button';
import Dialog from '@odere-pro/ui-components-kit-react/Dialog';

export default function DialogExample() {
  return (
    <>
      <Button label="Delete the run" data-ui-dialog-open="delete-run" />
      <Dialog
        id="delete-run"
        title="Delete the run?"
        text="The run and its log leave the history. You cannot undo this."
        confirmLabel="Delete the run"
        cancelLabel="Cancel"
        destructive
        onConfirm={() => console.log('Delete the run on the server here')}
      />
    </>
  );
}
