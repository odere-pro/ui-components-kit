const DAY = String.raw`\d{4}-\d{2}-\d{2}`;
const TIME = String.raw`\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?`;

const forms = {
  number: { pattern: /^-?(\d+(\.\d+)?|\.\d+)(e[-+]?\d+)?$/i, example: '38' },
  date: { pattern: new RegExp(`^${DAY}$`), example: '2026-12-24' },
  time: { pattern: new RegExp(`^${TIME}$`), example: '09:30' },
  'datetime-local': { pattern: new RegExp(`^${DAY}T${TIME}$`), example: '2026-12-24T09:30' },
} as const;

type Limited = keyof typeof forms;

type Limits = {
  readonly type?: string | undefined;
  readonly value?: string | undefined;
  readonly min?: string | undefined;
  readonly max?: string | undefined;
  readonly step?: string | undefined;
};

const isLimited = (type: string): type is Limited => Object.hasOwn(forms, type);

const inOrder = (type: Limited, min: string, max: string): boolean =>
  type === 'time' || (type === 'number' ? Number(min) <= Number(max) : min <= max);

export const limitProblems = (props: Limits): string[] => {
  const { type = 'text', min, max, step } = props;
  if (!isLimited(type))
    return (['min', 'max', 'step'] as const)
      .filter((key) => props[key] !== undefined)
      .map((key) => `${key}: the type "${type}" has no ${key}`);
  const { pattern, example } = forms[type];
  const problems = (['value', 'min', 'max'] as const).flatMap((key) => {
    const text = props[key];
    return text === undefined || pattern.test(text)
      ? []
      : [`${key}: "${text}" is not a ${type}, such as "${example}"`];
  });
  if (step !== undefined && step !== 'any' && !(Number(step) > 0 && Number.isFinite(Number(step))))
    problems.push(`step: "${step}" is not a number above 0 or "any"`);
  if (problems.length === 0 && min !== undefined && max !== undefined && !inOrder(type, min, max))
    problems.push(`min: "${min}" is more than the max "${max}"`);
  return problems;
};
