import { LIBRARIES, labelOf, type LibraryName } from '../libraries.ts';
import type { Choice } from './choice.ts';
import { fit } from './sizes.ts';

type View = {
  library: LibraryName;
  story: { id: string; text: string; isThere: boolean };
  choice: Choice;
  built: readonly LibraryName[];
  isWide: boolean;
};

const urlOf = (library: LibraryName, id: string, { mode, theme }: Choice, page: boolean) => {
  const globals = `theme:${mode};uiTheme:${theme}`;
  return page
    ? `/${library}/?path=/story/${id}&globals=${globals}`
    : `/${library}/iframe.html?viewMode=story&id=${id}&globals=${globals};a11y.manual:!true`;
};

const shell = (label: string): string => `
  <header>
    <label>${label} <select></select></label>
    <strong></strong>
    <a target="_blank">Open the Storybook</a>
  </header>
  <div class="room"><p></p><iframe></iframe></div>`;

const EMPTY = 'about:blank';
const LONGEST_PLAY = 10_000;

const BUSY = /^(preparing|loading|rendering|playing)$/;

type StoryWindow = Window & {
  __STORYBOOK_ADDONS_CHANNEL__?: { last: (event: string) => [{ newPhase: string }] | undefined };
};

const hasPlayed = (story: StoryWindow | null): boolean => {
  const phase = story?.__STORYBOOK_ADDONS_CHANNEL__?.last('storyRenderPhaseChanged')?.[0];
  return phase !== undefined && !BUSY.test(phase.newPhase);
};

const whenPlayed = async (
  frame: HTMLIFrameElement,
  before: Document | null,
  isWanted: () => boolean,
): Promise<void> => {
  const end = Date.now() + LONGEST_PLAY;
  while (isWanted() && Date.now() < end) {
    const story = frame.contentWindow as StoryWindow | null;
    if (frame.contentDocument !== before) {
      if (frame.contentDocument?.body?.classList.contains('sb-show-main')) frame.style.opacity = '';
      if (hasPlayed(story)) break;
    }
    await new Promise((next) => setTimeout(next, 50));
  }
  if (isWanted()) frame.style.opacity = '';
};

const partOf = <T extends Element>(root: Element, selector: string): T => {
  const part = root.querySelector<T>(selector);
  if (part === null) throw new Error(`The page has no ${selector}`);
  return part;
};

export const makeSide = (
  label: string,
  onLibrary: (name: LibraryName) => void,
  onPage: (page: Document) => void,
) => {
  const root = document.createElement('section');
  root.innerHTML = shell(label);
  const select = partOf<HTMLSelectElement>(root, 'select');
  const field = partOf<HTMLLabelElement>(root, 'label');
  const name = partOf<HTMLElement>(root, 'strong');
  const link = partOf<HTMLAnchorElement>(root, 'a');
  const room = partOf<HTMLElement>(root, '.room');
  const message = partOf<HTMLElement>(root, 'p');
  const frame = partOf<HTMLIFrameElement>(root, 'iframe');
  let width = 'fill';
  let wanted = EMPTY;
  let shown = EMPTY;
  let done = Promise.resolve();

  const resize = (): void => {
    const size = fit(width, { width: room.clientWidth, height: room.clientHeight });
    frame.style.width = `${size.width}px`;
    frame.style.height = `${size.height}px`;
    frame.style.transform = size.scale === 1 ? '' : `scale(${size.scale})`;
  };

  select.addEventListener('change', () => onLibrary(select.value as LibraryName));
  frame.addEventListener('load', () => {
    if (frame.contentDocument) onPage(frame.contentDocument);
  });
  new ResizeObserver(resize).observe(room);

  const load = (): Promise<void> => {
    if (wanted !== shown) {
      const url = wanted;
      const before = frame.contentDocument;
      shown = url;
      frame.style.opacity = '0';
      frame.contentWindow?.location.replace(url);
      done = url === EMPTY ? Promise.resolve() : whenPlayed(frame, before, () => shown === url);
    }
    return done;
  };

  const show = ({ library, story, choice, built, isWide }: View): void => {
    const text = labelOf(library);
    const isBuilt = built.includes(library);
    select.replaceChildren(
      ...LIBRARIES.map((one) => {
        const isReady = built.includes(one.name);
        const option = new Option(isReady ? one.label : `${one.label} (not built yet)`, one.name);
        option.disabled = !isReady;
        return option;
      }),
    );
    select.value = library;
    field.hidden = isWide;
    name.hidden = !isWide;
    name.textContent = text;
    root.setAttribute('aria-label', text);
    message.textContent = isBuilt
      ? `${text} does not have this story.`
      : `${text} is not built yet.`;
    message.hidden = isBuilt && story.isThere;
    frame.hidden = !message.hidden;
    link.hidden = frame.hidden;
    link.href = urlOf(library, story.id, choice, true);
    frame.title = `${text}: ${story.text}`;
    width = choice.width;
    resize();
    wanted = frame.hidden ? EMPTY : urlOf(library, story.id, choice, false);
    if (wanted === shown || shown === EMPTY) return;
    shown = EMPTY;
    frame.contentWindow?.location.replace(EMPTY);
  };

  return { root, show, load, page: () => frame.contentDocument };
};
