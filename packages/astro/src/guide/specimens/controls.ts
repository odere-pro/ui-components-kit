import { inEachMode, SHADOW } from './specimen.ts';

const missing = (id: string, part: string, guide: string) => ({
  id,
  drawnBy: 'missing' as const,
  part,
  guide,
});

const drawn = (id: string, part: string, guide: string) => ({
  id,
  drawnBy: 'component' as const,
  part,
  guide,
});

const inCards = inEachMode((mode, card) => {
  const column = (number: number) =>
    `#components > div:nth-child(15) > div${card} > div > div:nth-child(${String(number)})`;
  const [fields, menus, dialogs] = [column(1), column(2), column(3)];
  const field = (number: number) => `${fields} > div > div:nth-child(${String(number)})`;
  return [
    drawn(`kicker-fields-${mode}`, 'Kicker', `${fields} > p`),
    missing(`text-field-${mode}`, 'text field', field(1)),
    missing(`invalid-field-${mode}`, 'invalid text field', field(2)),
    missing(`select-${mode}`, 'select', field(3)),
    missing(`check-box-on-${mode}`, 'check box, on', `${field(4)} > span:nth-child(1)`),
    missing(`check-box-off-${mode}`, 'check box, off', `${field(4)} > span:nth-child(2)`),
    drawn(`kicker-menu-${mode}`, 'Kicker', `${menus} > p`),
    { ...missing(`menu-${mode}`, 'menu', `${menus} > div:nth-child(2)`), outside: SHADOW },
    { ...missing(`toast-${mode}`, 'toast', `${menus} > div:nth-child(3)`), outside: SHADOW },
    drawn(`button-undo-${mode}`, 'Button', `${menus} .bsec`),
    drawn(`kicker-dialog-${mode}`, 'Kicker', `${dialogs} > p`),
    { ...missing(`dialog-${mode}`, 'dialog', `${dialogs} > div:nth-child(2)`), outside: SHADOW },
    drawn(`button-cancel-${mode}`, 'Button', `${dialogs} > div:nth-child(2) .bsec`),
    drawn(`button-delete-run-${mode}`, 'Button', `${dialogs} > div:nth-child(2) .bpri`),
    missing(`empty-state-${mode}`, 'empty state', `${dialogs} > div:nth-child(3)`),
    drawn(`button-new-run-${mode}`, 'Button', `${dialogs} > div:nth-child(3) .bpri`),
  ];
});

export const controls = [
  {
    ...drawn('title-controls', 'Section', '#components > h3:nth-child(13)'),
    story: '[data-guide-group="controls"] h3',
  },
  {
    id: 'text-controls',
    drawnBy: 'page' as const,
    part: 'the text of the page',
    guide: '#components > p:nth-child(14)',
  },
  drawn('link', 'Link', '#components > p:nth-child(14) > span'),
  ...inCards,
];
