import { labelOf, type LibraryName } from '../libraries.ts';
import { markKey, type Data, type Story } from '../story.ts';

type Row = { story: Story; item: HTMLLIElement; button: HTMLButtonElement; hint: HTMLElement };

const make = <K extends keyof HTMLElementTagNameMap>(name: K, text = '') =>
  Object.assign(document.createElement(name), { textContent: text });

const WORDS = { good: 'Good', fault: 'Wrong' };

export const storyList = (
  root: HTMLElement,
  find: HTMLInputElement,
  data: Data,
  open: (id: string) => void,
) => {
  const rows: Row[] = [];
  const groups: { heading: HTMLElement; rows: Row[] }[] = [];
  let current = '';

  for (const story of data.stories) {
    if (story.title !== rows.at(-1)?.story.title) {
      const heading = make('h2', story.title.replaceAll('/', ' / '));
      const list = make('ul');
      root.append(heading, list);
      groups.push({ heading, rows: [] });
    }
    const button = make('button', story.name);
    button.type = 'button';
    const hint = make('small');
    button.append(hint);
    button.addEventListener('click', () => open(story.id));
    const item = make('li');
    item.append(button);
    root.lastElementChild?.append(item);
    const row = { story, item, button, hint };
    rows.push(row);
    groups.at(-1)?.rows.push(row);
  }

  const visible = (): Row[] => rows.filter(({ item }) => !item.hidden);

  const setTabStop = (row: Row | undefined): void => {
    for (const { button } of rows) button.tabIndex = -1;
    if (row) row.button.tabIndex = 0;
  };

  const showFound = (): void => {
    const words = find.value.trim().toLowerCase();
    for (const { story, item } of rows)
      item.hidden = !`${story.title} ${story.name}`.toLowerCase().includes(words);
    for (const { heading, rows: own } of groups)
      heading.hidden = own.every(({ item }) => item.hidden);
    const shown = visible();
    setTabStop(shown.find(({ story }) => story.id === current) ?? shown[0]);
  };

  const focusRow = (row: Row | undefined): void => {
    if (row === undefined) return;
    setTabStop(row);
    row.button.focus();
  };

  root.addEventListener('keydown', (event) => {
    const shown = visible();
    const place = shown.findIndex(({ button }) => button === document.activeElement);
    const next = {
      ArrowDown: shown[place + 1],
      ArrowUp: shown[Math.max(place - 1, 0)],
      Home: shown[0],
      End: shown.at(-1),
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    focusRow(next);
  });

  find.addEventListener('input', showFound);
  find.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    focusRow(visible().find(({ button }) => button.tabIndex === 0));
  });

  showFound();

  return {
    step: (by: number): string | undefined => {
      const shown = visible();
      const place = shown.findIndex(({ story }) => story.id === current);
      return shown[place === -1 ? 0 : place + by]?.story.id;
    },
    update: (id: string, shown: readonly LibraryName[]): void => {
      const moved = id !== current;
      current = id;
      for (const { story, button, hint } of rows) {
        const missing = shown.filter((name) => !story.libraries.includes(name));
        const mark = data.marks[story.id]?.[markKey(shown)]?.mark;
        const texts = missing.map((name) => `not in ${labelOf(name)}`);
        hint.textContent = [...texts, ...(mark ? [WORDS[mark]] : [])].join(', ');
        if (story.id === id) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      }
      const row = visible().find(({ story }) => story.id === id);
      if (!row || !moved) return;
      setTabStop(row);
      row.button.scrollIntoView({ block: 'nearest' });
    },
  };
};
