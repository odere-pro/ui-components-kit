import { inEachMode, SHADOW } from './specimen.ts';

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
    drawn(`text-field-${mode}`, 'Field', field(1)),
    drawn(`invalid-field-${mode}`, 'Field', field(2)),
    drawn(`select-${mode}`, 'Field', field(3)),
    drawn(`check-box-on-${mode}`, 'Checkbox', `${field(4)} > span:nth-child(1)`),
    drawn(`check-box-off-${mode}`, 'Checkbox', `${field(4)} > span:nth-child(2)`),
    drawn(`kicker-menu-${mode}`, 'Kicker', `${menus} > p`),
    {
      ...drawn(`menu-${mode}`, 'Menu', `${menus} > div:nth-child(2)`),
      story: `[data-specimen="menu-${mode}"] > [role="menu"]`,
      outside: SHADOW,
    },
    { ...drawn(`toast-${mode}`, 'Toast', `${menus} > div:nth-child(3)`), outside: SHADOW },
    {
      ...drawn(`button-undo-${mode}`, 'Button', `${menus} .bsec`),
      story: `[data-specimen="toast-${mode}"] [data-value="action"]`,
    },
    drawn(`kicker-dialog-${mode}`, 'Kicker', `${dialogs} > p`),
    { ...drawn(`dialog-${mode}`, 'Dialog', `${dialogs} > div:nth-child(2)`), outside: SHADOW },
    {
      ...drawn(`button-cancel-${mode}`, 'Button', `${dialogs} > div:nth-child(2) .bsec`),
      story: `[data-specimen="dialog-${mode}"] [data-value="dismiss"]`,
    },
    {
      ...drawn(`button-delete-run-${mode}`, 'Button', `${dialogs} > div:nth-child(2) .bpri`),
      story: `[data-specimen="dialog-${mode}"] [data-value="confirm"]`,
    },
    drawn(`empty-state-${mode}`, 'EmptyState', `${dialogs} > div:nth-child(3)`),
    {
      ...drawn(`button-new-run-${mode}`, 'Button', `${dialogs} > div:nth-child(3) .bpri`),
      story: `[data-specimen="empty-state-${mode}"] > button`,
    },
  ];
});

export const controls = [
  {
    ...drawn('title-controls', 'Section', '#components > h3:nth-child(13)'),
    story: '[data-guide-group="controls"] > .guide-group > .ui-section > h3',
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
