type Note = { part: string; problems: string[] };

const ERROR_SHOWN = 'sb-show-errordisplay';
const REGION = 'problem-note-status';
const PART_PROBLEM = /^(?!\w*Error:)([A-Z]\w+): (\w[\w.[\]-]*: .+)$/s;

export const noteOf = (message: string): Note | undefined => {
  const [, part, problems] = PART_PROBLEM.exec(message.trim()) ?? [];
  return part === undefined || problems === undefined
    ? undefined
    : { part, problems: problems.split('; ') };
};

const drawNote = (page: Document, { part, problems }: Note): HTMLElement => {
  const note = page.createElement('div');
  note.dataset.problemNote = '';
  note.style.cssText =
    'display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); color: var(--ui-color-text); font: var(--ui-type-small-size) / var(--ui-type-small-line-height) var(--ui-font-sans)';
  const title = page.createElement('p');
  title.style.margin = '0';
  title.textContent = `The ${part} waits for a value in Controls:`;
  const list = page.createElement('ul');
  list.style.cssText = 'margin: 0; padding-inline-start: var(--ui-space-5)';
  list.append(
    ...problems.map((problem) => Object.assign(page.createElement('li'), { textContent: problem })),
  );
  note.append(title, list);
  return note;
};

const regionOf = (page: Document): HTMLElement => {
  const known = page.getElementById(REGION);
  if (known) return known;
  const region = page.createElement('div');
  region.id = REGION;
  region.setAttribute('role', 'status');
  region.style.cssText =
    'position: absolute; inline-size: 1px; block-size: 1px; clip-path: inset(50%); overflow: hidden';
  page.body.append(region);
  return region;
};

const calm = (page: Document): void => {
  const box = page.querySelector<HTMLElement>('.sb-errordisplay');
  const native = box?.querySelector<HTMLElement>('.sb-errordisplay_main');
  if (!box || !native) return;
  const isShown = page.body.classList.contains(ERROR_SHOWN);
  const note = isShown
    ? noteOf(page.getElementById('error-message')?.textContent ?? '')
    : undefined;
  const drawn = note && drawNote(page, note);
  const old = box.querySelector('[data-problem-note]');
  if (old?.textContent !== drawn?.textContent) {
    old?.remove();
    if (drawn) box.append(drawn);
  }
  native.style.display = drawn ? 'none' : '';
  box.style.background = drawn ? 'var(--ui-color-page)' : '';
  const words = drawn?.textContent ?? '';
  const region = regionOf(page);
  if (region.textContent !== words) region.textContent = words;
};

export const showProblemsAsNote = (page: Document): void => {
  new MutationObserver(() => calm(page)).observe(page.documentElement, {
    attributeFilter: ['class'],
    childList: true,
    subtree: true,
  });
};
