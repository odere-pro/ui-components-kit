export const names = [
  'from',
  'to',
  'day',
  'time',
  'item',
  'boxes',
  'orders',
  'care',
  'van',
  'free',
  'note',
] as const;
export type Name = (typeof names)[number];
export type Values = Record<Name, string[]>;
export type PackingList = { name: string; size: number };
export type Fault = { name: Name | 'list'; text: string };

export const firstDay = '2026-12-18';

export const vans = [
  { value: 'small', label: 'Small van, 12 boxes', name: 'small van', space: 12 },
  { value: 'large', label: 'Large van, 40 boxes', name: 'large van', space: 40 },
  { value: 'cold', label: 'Cold van, 20 boxes', name: 'cold van', space: 20 },
];

const MOST = 5 * 1024 * 1024;

export const spaceIn = ({ van, free }: Pick<Values, 'van' | 'free'>): number => {
  const space = vans.find(({ value }) => value === van[0])?.space ?? 0;
  return Math.floor((space * Number(free[0] ?? 0)) / 100);
};

const boxFault = (values: Values): string | undefined => {
  const boxes = Number(values.boxes[0]);
  if (!Number.isInteger(boxes) || boxes < 1) return 'Write a whole number, 1 or more.';
  const space = spaceIn(values);
  if (boxes <= space) return undefined;
  const van = vans.find(({ value }) => value === values.van[0])?.name ?? 'van';
  return `The ${van} has space for ${String(space)}. Choose a different van or send less.`;
};

const listFault = ({ name, size }: PackingList): string | undefined => {
  if (!/\.(pdf|csv)$/i.test(name)) return 'Choose a PDF or CSV file.';
  return size > MOST ? 'Choose a file of 5 MB or less.' : undefined;
};

export const faultsOf = (values: Values, list?: PackingList): Fault[] => {
  const [from = '', to = '', day = '', time = '', item = ''] = [
    values.from[0],
    values.to[0],
    values.day[0],
    values.time[0],
    values.item[0],
  ];
  const texts: [Fault['name'], string | undefined | false][] = [
    ['from', from === '' && 'Choose the store that sends the goods.'],
    [
      'to',
      (to === '' && 'Choose the store that gets the goods.') ||
        (to === from && `Choose a store that is not ${from}.`),
    ],
    ['day', day < firstDay && `Choose ${firstDay} or a later day.`],
    ['time', time === '' && 'Write when the van leaves.'],
    [
      'item',
      item.trim() === '' && values.orders.length === 0 && 'Write an item, or choose an order.',
    ],
    ['boxes', boxFault(values)],
    [
      'van',
      values.care.includes('cold') &&
        values.van[0] !== 'cold' &&
        'Cold goods need the cold van. Choose that van.',
    ],
    ['list', list && listFault(list)],
  ];
  return texts.flatMap(([name, text]) => (text ? [{ name, text }] : []));
};
