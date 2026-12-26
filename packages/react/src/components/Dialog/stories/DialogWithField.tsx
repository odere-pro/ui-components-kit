import Button from '../../Button/Button.tsx';
import Dialog from '../Dialog.tsx';
import Field from '../../Field/Field.tsx';

export default function DialogWithField() {
  return (
    <>
      <Button label="Name the branch" data-ui-dialog-open="name-branch" hidden />
      <Dialog
        id="name-branch"
        title="Name the branch"
        confirmLabel="Make the branch"
        cancelLabel="Cancel"
      >
        <Field label="Name" name="branch" help="Letters, numbers and hyphens" />
        <Field label="Reason" name="reason" />
      </Dialog>
    </>
  );
}
