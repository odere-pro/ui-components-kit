import {
  agentParts,
  components,
  layouts,
  type Contract,
  type Field,
} from '@odere-pro/ui-components-kit-core';

type Control = { control: unknown; options?: readonly string[]; type?: unknown };
type ArgTypes = Record<string, Control>;
type Context = { parameters: { fileName?: string }; argTypes: ArgTypes };

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const FOLDER = /\/components\/(\w+)\//;
const OF_A_PART = /\/components\/(\w+)\/(?:stories\/|example\/)?(?:\1|Example)\w*\.stories\.ts$/;

const controlOf = (field: Field): Control => {
  const required = !field.optional;
  switch (field.type) {
    case 'enum':
      return {
        control: { type: field.values.length > 5 ? 'select' : 'inline-radio' },
        options: field.values,
        type: { name: 'enum', value: field.values, required },
      };
    case 'boolean':
      return { control: { type: 'boolean' }, type: { name: 'boolean', required } };
    case 'number':
      return { control: { type: 'number' }, type: { name: 'number', required } };
    case 'string':
      return { control: { type: 'text' }, type: { name: 'string', required } };
    default:
      return { control: { type: 'object' }, type: { name: 'object', value: {}, required } };
  }
};

export const partNameOf = (fileName = ''): string | undefined => FOLDER.exec(fileName)?.[1];

export const controlsOf = (name: string): ArgTypes => {
  const contract = contracts.find((item) => item.name === name);
  return Object.fromEntries(
    Object.entries(contract?.props ?? {}).map(([prop, field]) => [prop, controlOf(field)]),
  );
};

export const withControls = ({ parameters, argTypes }: Context): ArgTypes => {
  const name = OF_A_PART.exec(parameters.fileName ?? '')?.[1];
  if (name === undefined) return argTypes;
  return { ...argTypes, ...controlsOf(name) };
};
