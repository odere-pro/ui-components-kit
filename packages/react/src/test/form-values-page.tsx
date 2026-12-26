import { StrictMode, useLayoutEffect, useState, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot, type Root } from 'react-dom/client';
import Checkbox from '../components/Checkbox/Checkbox.tsx';
import Field from '../components/Field/Field.tsx';

type Values = Record<string, unknown>;
type Change = (event: { target: { value: string } }, value: unknown) => void;
export type Way = 'value' | 'checked' | 'upper' | 'refuse' | 'none' | 'defaultValue' | 'late';

const named = { label: 'Town', name: 'town' };

const parts = {
  Checkbox: [Checkbox, { ...named, value: 'yes' }],
  Field: [Field, named],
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
    default:
      return { value, onChange };
  }
};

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
      <Part {...args} {...propsOf(way, value, set)} />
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

export const now = (): unknown => held;
export const heard = (): string[] => events;
export const give = (next: unknown): void => flushSync(() => setHeld(next));
export { pageOf };
