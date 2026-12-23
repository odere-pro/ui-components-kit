import { describe, expect, it } from 'vitest';
import { keepPlaceLinksInStory } from './links.ts';

const pageWith = (base: { target: string } | null) => {
  const heard: ((event: Event) => void)[] = [];
  keepPlaceLinksInStory({
    addEventListener: (_type, listener) => void heard.push(listener as (event: Event) => void),
    querySelector: () => base,
  });
  return (href: string | null) => {
    const link = href === null ? null : { getAttribute: () => href };
    const event = { target: { closest: () => link } } as unknown as Event;
    heard.forEach((listener) => listener(event));
    return base?.target;
  };
};

describe('keepPlaceLinksInStory', () => {
  it('opens a link to a place of the page in the frame of the story', () => {
    expect(pageWith({ target: '_parent' })('#part-1')).toBe('_self');
  });

  it('opens each other link in the window of Storybook, also after a link to a place', () => {
    const press = pageWith({ target: '_parent' });
    press('#part-1');
    expect(press('iframe.html?id=a--b')).toBe('_parent');
  });

  it('changes nothing for a press that is not on a link, or with no base element', () => {
    expect(pageWith({ target: '_parent' })(null)).toBe('_parent');
    expect(pageWith(null)('#part-1')).toBeUndefined();
  });
});
