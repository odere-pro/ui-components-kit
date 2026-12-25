import { onNextDraw } from './live/next-draw.ts';

const OPEN = 'dialog[open][id], [popover][id]:popover-open';
let last: string | undefined;

const openAgain = (page: Document, id: string): void => {
  const part = page.getElementById(id);
  if (part instanceof HTMLDialogElement) {
    if (!part.open) part.showModal();
  } else if (part && !part.matches(':popover-open')) part.showPopover();
};

export const keepOpen = (page: Document, story: string): void => {
  const isSame = last === story;
  last = story;
  if (!isSame) return;
  const ids = [...page.querySelectorAll(OPEN)].map(({ id }) => id);
  if (ids.length > 0) onNextDraw(page, () => ids.forEach((id) => openAgain(page, id)));
};
