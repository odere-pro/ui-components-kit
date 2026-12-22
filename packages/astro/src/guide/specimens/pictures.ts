import { inEachMode } from './specimen.ts';

const inCards = inEachMode((mode, card) => {
  const figure = `#components > div:nth-child(21) > div${card} > div`;
  const story = `[data-specimen="figure-${mode}"]`;
  return [
    { id: `figure-${mode}`, drawnBy: 'component', part: 'Figure', guide: figure },
    {
      id: `figure-picture-${mode}`,
      drawnBy: 'component',
      part: 'Figure, picture',
      guide: `${figure} > div`,
      story: `${story} > img`,
    },
    {
      id: `figure-caption-${mode}`,
      drawnBy: 'component',
      part: 'Figure, caption',
      guide: `${figure} > p`,
      story: `${story} > figcaption`,
    },
  ];
});

export const pictures = [
  {
    id: 'title-pictures',
    drawnBy: 'component' as const,
    part: 'Section',
    guide: '#components > h3:nth-child(19)',
    story: '[data-guide-group="pictures"] h3',
  },
  {
    id: 'text-pictures',
    drawnBy: 'page' as const,
    part: 'the text of the page',
    guide: '#components > p:nth-child(20)',
  },
  ...inCards,
];
