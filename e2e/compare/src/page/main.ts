import type { LibraryName } from '../libraries.ts';
import { markKey, type Data, type Mark, type NewMark } from '../story.ts';
import {
  chooseLibrary,
  MODES,
  readChoice,
  shownLibraries,
  THEMES,
  WIDTHS,
  type Side,
} from './choice.ts';
import { scrollTogether } from './scroll-together.ts';
import { makeSide } from './side.ts';
import { GAP, LIST, WIDE_WINDOW } from './sizes.ts';
import { storyList } from './story-list.ts';
import { keepUserFocus } from './user-focus.ts';

const SAVED = 'compare-choice';
const TEXTS: Record<string, string> = {
  light: 'Light',
  dark: 'Dark',
  default: 'Default',
  classic: 'Classic',
  fill: 'The side',
  '390': 'Phone, 390 px',
  '768': 'Tablet, 768 px',
  '1440': 'Desktop, 1440 px',
};

const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (element === null) throw new Error(`The page has no element ${id}`);
  return element as T;
};

const start = async (): Promise<void> => {
  const answer = await fetch('/data');
  const data = (await answer.json()) as Data;
  const heading = byId('story');
  if (data.stories.length === 0) {
    heading.textContent = 'No Storybook is built. Run make dev compare.';
    return;
  }

  const { style, dataset } = document.documentElement;
  style.setProperty('--list-width', `${LIST}px`);
  style.setProperty('--gap', `${GAP}px`);

  const wide = matchMedia(`(width >= ${WIDE_WINDOW}px)`);
  const note = byId<HTMLInputElement>('note');
  let turn = 0;
  let choice = readChoice(localStorage.getItem(SAVED), data.built);
  const wanted = decodeURIComponent(location.hash.slice(1));
  let story = data.stories.find(({ id }) => id === wanted) ?? data.stories[0]!;

  const user = keepUserFocus(window);
  const follow = scrollTogether(() =>
    sides.map(({ page }) => page()).filter((page) => page !== null),
  );
  const connect = (page: Document): void => {
    follow(page);
    user.watch(page);
  };
  const onLibrary = (side: Side) => (name: LibraryName) => {
    choice = chooseLibrary(choice, side, name);
    render();
  };
  const sides = [
    makeSide('Left', onLibrary('left'), connect),
    makeSide('Right', onLibrary('right'), connect),
    makeSide('', () => {}, connect),
  ];
  byId('sides').append(...sides.map(({ root }) => root));

  const compared = (): LibraryName[] => shownLibraries(choice, wide.matches);
  const markNow = (): Mark =>
    data.marks[story.id]?.[markKey(compared().filter((name) => data.built.includes(name)))] ?? {};

  const list = storyList(byId('stories'), byId<HTMLInputElement>('find'), data, (id) => go(id));

  const go = (id: string | undefined): void => {
    const next = data.stories.find((one) => one.id === id);
    if (next === undefined) return;
    story = next;
    render();
  };

  const showMark = (): void => {
    const { mark, note: text = '' } = markNow();
    byId('good').setAttribute('aria-pressed', String(mark === 'good'));
    byId('fault').setAttribute('aria-pressed', String(mark === 'fault'));
    note.value = text;
  };

  const load = async (): Promise<void> => {
    turn += 1;
    const own = turn;
    const shown = sides.filter(({ root }) => !root.hidden);
    if (!story.plays) {
      for (const side of shown) void side.load();
      return;
    }
    for (const side of shown) {
      if (own !== turn) return;
      await user.during(side.load);
    }
  };

  const render = (): void => {
    const shown = compared();
    const text = `${story.title} / ${story.name}`;
    dataset.mode = choice.mode;
    localStorage.setItem(SAVED, JSON.stringify(choice));
    history.replaceState(null, '', `#${story.id}`);
    heading.textContent = `${text} (${data.stories.indexOf(story) + 1} of ${data.stories.length})`;
    for (const [place, side] of sides.entries()) {
      const library = shown[place];
      side.root.hidden = library === undefined;
      if (library === undefined) continue;
      const isThere = story.libraries.includes(library);
      side.show({
        library,
        story: { id: story.id, text, isThere },
        choice,
        built: data.built,
        isWide: wide.matches,
      });
    }
    list.update(
      story.id,
      shown.filter((name) => data.built.includes(name)),
    );
    showMark();
    void load();
  };

  let lastSave: Promise<unknown> = Promise.resolve();

  const save = (next: Mark): Promise<void> => {
    const libraries = compared().filter((name) => data.built.includes(name));
    const body: NewMark = { id: story.id, libraries, ...next };
    const saved = lastSave.then(async () => {
      const answer = await fetch('/marks', { method: 'POST', body: JSON.stringify(body) });
      if (!answer.ok) throw new Error('The mark is not saved');
      data.marks = (await answer.json()) as Data['marks'];
      render();
    });
    lastSave = saved.catch(() => undefined);
    return saved;
  };

  const markOnPress = (mark: 'good' | 'fault'): void => {
    const button = byId(mark);
    let atPress: Mark = {};
    button.addEventListener('pointerdown', () => {
      atPress = markNow();
    });
    button.addEventListener('click', ({ detail }) => {
      const { mark: old } = detail === 0 ? markNow() : atPress;
      void save({ note: note.value, ...(old === mark ? {} : { mark }) });
    });
  };

  const fill = (id: 'mode' | 'theme' | 'width', values: readonly string[]): void => {
    const select = byId<HTMLSelectElement>(id);
    select.append(...values.map((value) => new Option(TEXTS[value], value)));
    select.value = choice[id];
    select.addEventListener('change', () => {
      choice = { ...choice, [id]: select.value };
      render();
    });
  };

  fill('mode', MODES);
  fill('theme', THEMES);
  fill('width', WIDTHS);
  byId('back').addEventListener('click', () => go(list.step(-1)));
  byId('next').addEventListener('click', () => go(list.step(1)));
  markOnPress('good');
  markOnPress('fault');
  note.addEventListener('change', () => {
    const { mark = 'fault' } = markNow();
    void save({ mark, note: note.value });
  });
  wide.addEventListener('change', render);
  addEventListener('hashchange', () => go(decodeURIComponent(location.hash.slice(1))));
  render();
};

await start();
