import { inEachMode } from './specimen.ts';

const inCards = inEachMode((mode, card) => {
  const chart = (number: number) =>
    `#components > div:nth-child(18) > div${card} > div > div:nth-child(${String(number)})`;
  return [
    {
      id: `kicker-bar-chart-${mode}`,
      drawnBy: 'component',
      part: 'Kicker',
      guide: `${chart(1)} > p`,
    },
    { id: `bar-chart-${mode}`, drawnBy: 'component', part: 'BarChart', guide: `${chart(1)} > div` },
    {
      id: `kicker-line-chart-${mode}`,
      drawnBy: 'component',
      part: 'Kicker',
      guide: `${chart(2)} > p`,
      story: `[data-specimen="line-chart-${mode}"] > [data-part="title"]`,
    },
    {
      id: `line-chart-${mode}`,
      drawnBy: 'component',
      part: 'LineChart',
      guide: `${chart(2)} > svg`,
      story: `[data-specimen="line-chart-${mode}"] > [data-part="plot"]`,
    },
  ];
});

export const charts = [
  {
    id: 'title-charts',
    drawnBy: 'component' as const,
    part: 'Section',
    guide: '#components > h3:nth-child(16)',
    story: '[data-guide-group="charts"] h3',
  },
  {
    id: 'text-charts',
    drawnBy: 'page' as const,
    part: 'the text of the page',
    guide: '#components > p:nth-child(17)',
  },
  ...inCards,
];
