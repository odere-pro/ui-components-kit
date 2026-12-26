import { StrictMode, useLayoutEffect, useState, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot, type Root } from 'react-dom/client';
import Autocomplete from '../components/Autocomplete/Autocomplete.tsx';
import Checkbox from '../components/Checkbox/Checkbox.tsx';
import CheckboxGroup from '../components/CheckboxGroup/CheckboxGroup.tsx';
import Field from '../components/Field/Field.tsx';
import MultiSelect from '../components/MultiSelect/MultiSelect.tsx';
import Option from '../components/Option/Option.tsx';
import OptionGroup from '../components/OptionGroup/OptionGroup.tsx';
import Select from '../components/Select/Select.tsx';
import Slider from '../components/Slider/Slider.tsx';
import TextArea from '../components/TextArea/TextArea.tsx';

type Values = Record<string, unknown>;
type Change = (event: { target: { value: string } }, value: unknown) => void;
export type Way =
  'value' | 'checked' | 'upper' | 'refuse' | 'none' | 'defaultValue' | 'late' | 'reversed';

const named = { label: 'Town', name: 'town' };
const towns = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'west', label: 'West' },
];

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
  CheckboxGroup: [CheckboxGroup, { ...named, options: towns }],
  Field: [Field, named],
  MultiSelect: [
    MultiSelect,
    { ...named, options: towns, noneLabel: 'None', countLabel: '{count} towns', required: true },
  ],
  Option: [Option, { ...named, value: 'yes' }],
  OptionGroup: [OptionGroup, { ...named, options: towns }],
  Select: [
    Select,
    {
      ...named,
      options: [
        { value: 'north', label: 'North' },
        { value: 'south', label: 'South' },
        { value: 'west', label: 'West' },
      ],
    },
  ],
  Slider: [Slider, { ...named, valueLabel: '{value} km' }],
  TextArea: [TextArea, named],
} as const;

export type PartName = keyof typeof parts;

let root: Root | undefined;
let held: unknown;
let events: string[] = [];
let setHeld: (next: unknown) => void = () => undefined;

const propsOf = (way: Way, value: unknown, set: (next: unknown) => void): Values => {
  const onChange: Change = (event, next) => {
    events.push(`${event.target.value}|${String(next)}`);
    set(next);
  };
  switch (way) {
    case 'checked':
      return { checked: value, onChange };
    case 'upper':
      return { value, onChange: ((_, next) => set(String(next).toUpperCase())) as Change };
    case 'refuse':
      return { value, onChange: () => undefined };
    case 'none':
      return { value };
    case 'defaultValue':
      return { defaultValue: value, onChange: ((_, next) => events.push(String(next))) as Change };
    case 'late':
      return { value, onChange: ((_, next) => setTimeout(() => set(next), 20)) as Change };
    case 'reversed':
      return {
        value,
        onChange: ((event, next) => {
          events.push(`${event.target.value}|${String(next)}`);
          set([...(next as string[])].reverse());
        }) as Change,
      };
    default:
      return { value, onChange };
  }
};

const renamed: Partial<Record<PartName, Values>> = {
  CheckboxGroup: { value: 'values', defaultValue: 'defaultValues' },
  MultiSelect: { value: 'values', defaultValue: 'defaultValues' },
  Option: { value: 'checked', defaultValue: 'defaultChecked' },
};

const forPart = (name: PartName, props: Values): Values =>
  Object.fromEntries(
    Object.entries(props).map(([key, value]) => [String(renamed[name]?.[key] ?? key), value]),
  );

function Probe({ name, way, start }: { name: PartName; way: Way; start: unknown }) {
  const [value, set] = useState(start);
  const [component, args] = parts[name];
  const Part = component as unknown as ComponentType<Values>;
  useLayoutEffect(() => {
    held = value;
    setHeld = set;
  }, [value]);
  return (
    <form>
      <Part {...args} {...forPart(name, propsOf(way, value, set))} />
      {name === 'Option' && <input type="radio" name="town" id="other" />}
      <button type="reset">Reset</button>
    </form>
  );
}

const pageOf = (name: PartName, way: Way, start: unknown) => (
  <StrictMode>
    <Probe name={name} way={way} start={start} />
  </StrictMode>
);

const container = (): HTMLElement => {
  root?.unmount();
  events = [];
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  return place;
};

export const show = (name: PartName, way: Way, start?: unknown): void => {
  const place = container();
  root = createRoot(place);
  flushSync(() => root?.render(pageOf(name, way, start)));
};

export const hydrateAfterTyping = async (html: string, typed: string): Promise<void> => {
  const place = container();
  place.innerHTML = html;
  const control = place.querySelector('input');
  if (control) control.value = typed;
  root = hydrateRoot(place, pageOf('Field', 'value', 'first'));
  await new Promise((done) => setTimeout(done, 50));
};

export const hydrate = async (
  html: string,
  name: PartName,
  way: Way,
  start: unknown,
): Promise<void> => {
  const place = container();
  place.innerHTML = html;
  root = hydrateRoot(place, pageOf(name, way, start));
  await new Promise((done) => setTimeout(done, 50));
};

export const now = (): unknown => held;
export const heard = (): string[] => events;
export const give = (next: unknown): void => flushSync(() => setHeld(next));
export { pageOf };
