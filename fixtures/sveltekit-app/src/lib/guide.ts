const guide = (title: string, numbers: string[], other: string) => ({
  title,
  other,
  parts: numbers.map((name, index) => ({
    id: name,
    number: String(index + 1),
    label: name,
    sections: ['install', 'check'].map((section) => ({ id: `${name}-${section}`, label: section })),
  })),
});

export const guides = {
  one: guide('Guide one', ['start', 'use'], 'two'),
  two: guide('Guide two', ['plan', 'build', 'ship'], 'one'),
};

export type GuidePage = keyof typeof guides;
