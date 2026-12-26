import { watchLook } from '../../kit/live.ts';
import { exampleId } from './progress-data.ts';

const addressOf = (mode: string, theme: string): string =>
  `iframe.html?id=${exampleId}&viewMode=story&globals=theme:${mode};uiTheme:${theme}`;

const inStorybook = (): boolean => window.location.pathname.endsWith('/iframe.html');

export const bindExample = (root: HTMLElement): (() => void) => {
  if (!inStorybook()) return () => undefined;
  return watchLook(root, ({ mode, theme }) => {
    const address = addressOf(mode, theme === 'classic' ? 'classic' : 'default');
    for (const frame of root.querySelectorAll('iframe')) frame.src = address;
    for (const link of root.querySelectorAll('a')) link.href = address;
  });
};

export const bindPartList = (root: HTMLElement): (() => void) => {
  const outline = root.ownerDocument.querySelector('.kit-page-outline');
  const rows = [...root.querySelectorAll<HTMLElement>('[data-part-link]')];
  rows.forEach((row) => delete row.dataset.partLink);
  const follow = (): void => {
    const current = outline?.querySelector('a[aria-current]')?.getAttribute('href');
    for (const link of root.querySelectorAll('a')) {
      if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const watch = new MutationObserver(follow);
  if (outline) watch.observe(outline, { subtree: true, attributeFilter: ['aria-current'] });
  follow();
  return () => watch.disconnect();
};

const bindEach = (
  scope: ParentNode,
  selector: string,
  bind: (root: HTMLElement) => () => void,
): (() => void)[] =>
  [...scope.querySelectorAll<HTMLElement>(selector)]
    .filter((root) => root.dataset.progressBound === undefined)
    .map((root) => {
      root.dataset.progressBound = '';
      const stop = bind(root);
      return () => {
        stop();
        delete root.dataset.progressBound;
      };
    });

export const bindProgressPage = (scope: ParentNode): (() => void) => {
  const stops = [
    ...bindEach(scope, '[data-progress-example]', bindExample),
    ...bindEach(scope, '[data-progress-parts]', bindPartList),
  ];
  return () => stops.forEach((stop) => stop());
};
