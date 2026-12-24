import { watchLook } from '../../kit/live.ts';

export const LOADED = 'guide:loaded';

const FIRST_HEIGHT = 800;
const SMALL_ROOM = 600;

const within = <Found extends HTMLElement>(root: HTMLElement, selector: string): Found => {
  const found = root.querySelector<Found>(selector);
  if (found === null) throw new Error(`The live screen has no ${selector}`);
  return found;
};

const storyOf = (frame: HTMLIFrameElement): HTMLElement | null =>
  frame.contentDocument?.querySelector<HTMLElement>('#storybook-root .ui-frame') ?? null;

const bindFrame = (root: HTMLElement): (() => void) => {
  const frame = within<HTMLIFrameElement>(root, 'iframe');
  const pane = within(root, '[data-window]');
  let height = FIRST_HEIGHT;
  let asked = 0;
  let grown: ResizeObserver | undefined;
  let waits: MutationObserver | undefined;

  const fit = (): void => {
    cancelAnimationFrame(asked);
    asked = requestAnimationFrame(resize);
  };

  const resize = (): void => {
    const room = root.clientWidth;
    const width = Number(room < SMALL_ROOM ? root.dataset.phoneWidth : root.dataset.width);
    const borders = pane.offsetWidth - pane.clientWidth;
    const scale = Math.min(1, (room - borders) / width);
    pane.style.setProperty('--live-scale', String(scale));
    pane.inert = scale < 1;
    pane.style.inlineSize = `${String(Math.ceil(width * scale) + borders)}px`;
    pane.style.blockSize = `${String(Math.ceil(height * scale) + borders)}px`;
    frame.style.inlineSize = `${String(width)}px`;
    frame.style.blockSize = `${String(height)}px`;
  };

  const ready = (): boolean => {
    const story = storyOf(frame);
    const main = story?.querySelector('main');
    if (!story || !main) return false;
    story.ownerDocument.documentElement.style.scrollbarGutter = 'auto';
    grown?.disconnect();
    grown = new ResizeObserver(() => {
      height = Math.max(FIRST_HEIGHT, Math.ceil(main.getBoundingClientRect().bottom));
      fit();
    });
    grown.observe(main);
    root.dataset.loaded = '';
    root.dispatchEvent(new CustomEvent(LOADED, { bubbles: true }));
    return true;
  };

  const onLoad = (): void => {
    waits?.disconnect();
    const body = frame.contentDocument?.body;
    if (!body || ready()) return;
    waits = new MutationObserver(() => {
      if (ready()) waits?.disconnect();
    });
    waits.observe(body, { childList: true, subtree: true });
  };

  frame.addEventListener('load', onLoad);
  let room = -1;
  const resized = new ResizeObserver(() => {
    if (root.clientWidth === room) return;
    room = root.clientWidth;
    fit();
  });
  resized.observe(root);
  const stopLook = watchLook(root, ({ theme, mode }) => {
    const globals = `theme:${mode === 'dark' ? 'dark' : 'light'};uiTheme:${theme === 'ink' ? 'default' : theme}`;
    delete root.dataset.loaded;
    frame.src = `iframe.html?viewMode=story&id=${root.dataset.liveScreen ?? ''}&globals=${globals}`;
  });
  return () => {
    stopLook();
    cancelAnimationFrame(asked);
    resized.disconnect();
    grown?.disconnect();
    waits?.disconnect();
    frame.removeEventListener('load', onLoad);
  };
};

export const bindLiveScreen = (root: HTMLElement): (() => void) => {
  if (root.dataset.liveBound !== undefined) return () => undefined;
  root.dataset.liveBound = '';
  const stop = bindFrame(root);
  return () => {
    stop();
    delete root.dataset.liveBound;
  };
};

export const bindLiveScreens = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-live-screen]')].map(bindLiveScreen);
  return () => stops.forEach((stop) => stop());
};
