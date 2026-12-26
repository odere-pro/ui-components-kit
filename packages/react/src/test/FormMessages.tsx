import {
  autocomplete,
  checkboxGroup,
  field,
  fileField,
  multiSelect,
  optionGroup,
  select,
  textArea,
} from '@odere-pro/ui-components-kit-core';
import Autocomplete from '../components/Autocomplete/Autocomplete.tsx';
import CheckboxGroup from '../components/CheckboxGroup/CheckboxGroup.tsx';
import Field from '../components/Field/Field.tsx';
import FileField from '../components/FileField/FileField.tsx';
import MultiSelect from '../components/MultiSelect/MultiSelect.tsx';
import OptionGroup from '../components/OptionGroup/OptionGroup.tsx';
import Select from '../components/Select/Select.tsx';
import TextArea from '../components/TextArea/TextArea.tsx';
import { messageProps } from './message-props.ts';

const sides = ['server', 'script'] as const;

export default function FormMessages() {
  return sides.map((from) => (
    <div key={from} data-from={from}>
      <Field {...messageProps(from, field.fixtures.invalid)} />
      <TextArea {...messageProps(from, textArea.fixtures.invalid)} />
      <FileField {...messageProps(from, fileField.fixtures.invalid)} />
      <Select {...messageProps(from, select.fixtures.invalid)} />
      <MultiSelect {...messageProps(from, multiSelect.fixtures.invalid)} />
      <Autocomplete {...messageProps(from, autocomplete.fixtures.invalid)} />
      <OptionGroup {...messageProps(from, optionGroup.fixtures.invalid)} />
      <CheckboxGroup {...messageProps(from, checkboxGroup.fixtures.invalid)} />
    </div>
  ));
}
