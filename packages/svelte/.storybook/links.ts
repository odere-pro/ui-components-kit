type Link = { getAttribute: (name: string) => string | null };
type Frame = { target: string };
type Page = Pick<EventTarget, 'addEventListener'> & {
  querySelector: (selector: 'base') => unknown;
};

const STORY_FRAME = '_self';
const STORYBOOK_WINDOW = '_parent';

const linkOf = (target: unknown): Link | null =>
  (target as { closest?: (selector: string) => Link | null } | null)?.closest?.('a[href]') ?? null;

export const keepPlaceLinksInStory = (page: Page): void => {
  page.addEventListener(
    'click',
    (event) => {
      const link = linkOf(event.target);
      const base = page.querySelector('base') as Frame | null;
      if (link === null || base === null) return;
      const place = link.getAttribute('href')?.startsWith('#') === true;
      base.target = place ? STORY_FRAME : STORYBOOK_WINDOW;
    },
    { capture: true },
  );
};
