export interface Controlled {
  readonly name: string;
  readonly first: string;
  readonly type: string;
}

const FIRST = /\b(default(Value|Values|Checked))\?:/;
const VALUE = /\bonChange\?: OnChange<([\w[\]]+)/;

export const controlledOf = (source: string): Controlled | undefined => {
  const [, first, prop] = FIRST.exec(source) ?? [];
  const [, type] = VALUE.exec(source) ?? [];
  if (first === undefined || prop === undefined || type === undefined) return undefined;
  return { name: prop.toLowerCase(), first, type };
};

export const controlText = (definition: string): string =>
  definition
    .replace('. After the first render, the native element owns it', '')
    .replace(/^The first /, 'The ')
    .replace(/ (?:at )?first$/, '')
    .replace('of the first choice', 'of the choice')
    .concat(
      '. With `onChange`, your state holds it. With no `onChange`, it is only the first value',
    );

export const controlRows = ({
  name,
  first,
  type,
}: Controlled): readonly (readonly [name: string, type: string, start: string, does: string])[] => [
  [
    first,
    type,
    'No value',
    `The first value, in place of \`${name}\`, when your app does not hold it. The control then keeps the input of the user`,
  ],
  [
    'onChange',
    `(event, value: ${type}) => void`,
    'No value',
    'Runs at each change, also when a form reset changes the value. It gets the event of the browser and the new value. `event.target` is the native control',
  ],
];
