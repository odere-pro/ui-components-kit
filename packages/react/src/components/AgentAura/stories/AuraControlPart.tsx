import type { ReactNode } from 'react';
import {
  autocomplete,
  composer,
  fileField,
  menu,
  multiSelect,
  select,
  slider,
  textArea,
} from '@odere-pro/ui-components-kit-core';
import Autocomplete from '../../Autocomplete/Autocomplete.tsx';
import Button from '../../Button/Button.tsx';
import Checkbox from '../../Checkbox/Checkbox.tsx';
import Composer from '../../Composer/Composer.tsx';
import Field from '../../Field/Field.tsx';
import FileField from '../../FileField/FileField.tsx';
import Menu from '../../Menu/Menu.tsx';
import MultiSelect from '../../MultiSelect/MultiSelect.tsx';
import Option from '../../Option/Option.tsx';
import Select from '../../Select/Select.tsx';
import Slider from '../../Slider/Slider.tsx';
import TextArea from '../../TextArea/TextArea.tsx';
import type { AuraControlName } from './aura-controls.ts';

type Props = { control: AuraControlName; disabled?: boolean };
type Shared = { disabled: boolean; name: string };

const controls: Record<AuraControlName, (own: Shared) => ReactNode> = {
  Button: ({ disabled }) => <Button label="Write a summary" disabled={disabled} />,
  SealButton: ({ disabled }) => <Button label="Apply the change" seal disabled={disabled} />,
  Field: (own) => <Field label="Title" value="Open orders" {...own} />,
  TextArea: (own) => <TextArea {...textArea.fixtures.default} {...own} />,
  FileField: (own) => <FileField {...fileField.fixtures.default} {...own} />,
  Slider: (own) => <Slider {...slider.fixtures.default} {...own} />,
  Select: (own) => <Select {...select.fixtures.default} {...own} />,
  MultiSelect: (own) => <MultiSelect {...multiSelect.fixtures.default} {...own} />,
  Autocomplete: (own) => <Autocomplete {...autocomplete.fixtures.default} {...own} />,
  Checkbox: (own) => <Checkbox label="Run the tests first" checked {...own} />,
  Option: (own) => <Option label="Each week" value="week" checked {...own} />,
  Menu: () => <Menu {...menu.fixtures.default} />,
  Composer: () => <Composer {...composer.fixtures.default} />,
};

export default function AuraControlPart({ control, disabled = false }: Props) {
  return controls[control]({ disabled, name: `${control}-${disabled ? 'disabled' : 'enabled'}` });
}
