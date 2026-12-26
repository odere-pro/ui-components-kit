import Button from '../../Button/Button.tsx';
import Field from '../../Field/Field.tsx';

export default function PopoverForm() {
  return (
    <>
      <Field label="Name" name="run" help="Letters, numbers and hyphens" />
      <Button label="Save the name" value="save" />
    </>
  );
}
