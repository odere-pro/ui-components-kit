export type Colour = { value: string; transparent: boolean };

const amount = /^([+-]?(?:\d{1,6}(?:\.\d{0,12})?|\.\d{1,12}))(%|deg|turn|rad|grad)?$/;
const degrees: Record<string, number> = { '': 1, deg: 1, turn: 360, rad: 180 / Math.PI, grad: 0.9 };

type Scale = { full: number; plain: number; max?: number };

const round = (value: number): number => Number(value.toFixed(4));

const scaled = (text: string, { full, plain, max = full }: Scale): number | undefined => {
  const [, digits, unit = ''] = amount.exec(text) ?? [];
  if (digits === undefined || (unit !== '' && unit !== '%')) return undefined;
  const value = Number(digits) * (unit === '%' ? full / 100 : plain);
  return value >= 0 && value <= max ? round(value) : undefined;
};

const angle = (text: string): number | undefined => {
  const [, digits, unit = ''] = amount.exec(text) ?? [];
  const turn = degrees[unit];
  if (digits === undefined || turn === undefined) return undefined;
  return round((((Number(digits) * turn) % 360) + 360) % 360);
};

const channel = (text: string) => scaled(text, { full: 255, plain: 1 });
const percent = (text: string) => scaled(text, { full: 100, plain: 1 });
const lightness = (text: string) => scaled(text, { full: 1, plain: 1 });
const chroma = (text: string) => scaled(text, { full: 0.4, plain: 1, max: 0.5 });

const spaces = {
  rgb: { read: [channel, channel, channel], units: ['', '', ''], commas: true },
  hsl: { read: [angle, percent, percent], units: ['', '%', '%'], commas: true },
  oklch: { read: [lightness, chroma, angle], units: ['', '', ''], commas: false },
} as const;

const argumentsOf = (inside: string, commas: boolean): string[] | undefined => {
  if (inside.includes(','))
    return commas ? inside.split(',').map((part) => part.trim()) : undefined;
  const [channels = '', alpha, ...more] = inside.split('/');
  if (more.length > 0) return undefined;
  const parts = channels.trim().split(/\s+/);
  if (parts.length !== 3) return undefined;
  return alpha === undefined ? parts : [...parts, alpha.trim()];
};

export const readFunction = (name: string, inside: string): Colour | undefined => {
  const space = name.toLowerCase().replace(/a$/, '') as keyof typeof spaces;
  const { read, units, commas } = spaces[space];
  const parts = argumentsOf(inside, commas);
  if (parts === undefined || parts.length < 3 || parts.length > 4) return undefined;
  const values = read.map((one, index) => one(parts[index] ?? ''));
  const alpha = parts[3] === undefined ? 1 : lightness(parts[3]);
  if (alpha === undefined || values.includes(undefined)) return undefined;
  const channels = values.map((value, index) => `${String(value)}${units[index] ?? ''}`).join(' ');
  const transparent = alpha < 1;
  return { value: `${space}(${channels}${transparent ? ` / ${String(alpha)}` : ''})`, transparent };
};

export const readHex = (digits: string): Colour | undefined => {
  if (![3, 4, 6, 8].includes(digits.length)) return undefined;
  const long = digits.length < 6 ? digits.replace(/./g, '$&$&') : digits;
  const [colour, alpha] = [long.slice(0, 6).toLowerCase(), long.slice(6).toLowerCase()];
  const transparent = alpha !== '' && alpha !== 'ff';
  return { value: `#${colour}${transparent ? alpha : ''}`, transparent };
};
