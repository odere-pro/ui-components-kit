import { flushSync, mount, tick, unmount, type Component, type ComponentProps } from 'svelte';
import Autocomplete from '../components/Autocomplete/Autocomplete.svelte';
import Checkbox from '../components/Checkbox/Checkbox.svelte';
import CheckboxGroup from '../components/CheckboxGroup/CheckboxGroup.svelte';
import Disclosure from '../components/Disclosure/Disclosure.svelte';
import Field from '../components/Field/Field.svelte';
import MultiSelect from '../components/MultiSelect/MultiSelect.svelte';
import Option from '../components/Option/Option.svelte';
import OptionGroup from '../components/OptionGroup/OptionGroup.svelte';
import Select from '../components/Select/Select.svelte';
import Slider from '../components/Slider/Slider.svelte';
import TextArea from '../components/TextArea/TextArea.svelte';
import TwoWayProbe from './TwoWayProbe.svelte';

const named = { label: 'Town', name: 'town' };
const options = ['North', 'South', 'West'].map((label) => ({ label, value: label.toLowerCase() }));

const parts = {
  Autocomplete: [
    Autocomplete,
    {
      ...named,
      options: ['Malmö', 'Oslo'],
      emptyLabel: 'No town.',
      countLabel: 'Towns: {count}',
      optionsOnly: true,
    },
  ],
  Checkbox: [Checkbox, { ...named, value: 'yes' }],
  CheckboxGroup: [CheckboxGroup, { ...named, options }],
  Disclosure: [Disclosure, { label: 'How the total is counted' }],
  Field: [Field, named],
  MultiSelect: [
    MultiSelect,
    { ...named, options, noneLabel: 'None', countLabel: '{count} towns', required: true },
  ],
  Option: [Option, { ...named, value: 'yes' }],
  OptionGroup: [OptionGroup, { ...named, options }],
  Select: [Select, { ...named, options }],
  Slider: [Slider, { ...named, valueLabel: '{value} km' }],
  TextArea: [TextArea, named],
} as const;

export type PartName = keyof typeof parts;
export type Way = ComponentProps<typeof TwoWayProbe>['way'];

let probes: ReturnType<typeof TwoWayProbe>[] = [];

export const show = async (name: PartName, way: Way, ...starts: unknown[]): Promise<void> => {
  for (const probe of probes) await unmount(probe);
  const [component, args] = parts[name];
  probes = starts.map((start) =>
    mount(TwoWayProbe, {
      target: document.body,
      props: {
        component: component as unknown as Component<Record<string, unknown>>,
        args,
        way,
        start,
      },
    }),
  );
  flushSync();
};

export const now = (): unknown => probes[0]?.now();

export const give = async (next: unknown): Promise<void> => {
  probes[0]?.give(next);
  await tick();
};

export const add = async (item: string): Promise<void> => {
  probes[0]?.add(item);
  await tick();
};
