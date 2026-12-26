import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindScrollspy } from './scrollspy.ts';

const nextFrame = () => new Promise(requestAnimationFrame);
const drawn = async () => {
  await nextFrame();
  await nextFrame();
};
const current = () => [...document.querySelectorAll('[aria-current]')].map((a) => a.textContent);

const outline = '<nav data-toc="1"><a href="#space">Space</a></nav>';
const text =
  '<main><section class="ui-part" data-part="1"><section data-section id="space"></section></section></main>';
const counter = '<p data-ui-counter data-text="{part} of {total}"></p>';

const inView = () => ({ top: 10, bottom: 1000 }) as DOMRect;
const show = (html: string): void => {
  document.body.innerHTML = html;
  for (const part of document.querySelectorAll('section')) part.getBoundingClientRect = inView;
};

let stop: () => void;

beforeEach(() => {
  document.body.innerHTML = '';
  stop = bindScrollspy(document, window);
});

afterEach(() => stop());

describe('the scrollspy on a page that gets new content at the same height', () => {
  it('marks the section of a text and a Toc that arrive later', async () => {
    show(outline + text);
    await drawn();
    expect(current()).toEqual(['Space']);
  });

  it('marks the section again when a new Toc replaces the old one', async () => {
    show(outline + text);
    await drawn();
    document.querySelector('nav')!.outerHTML = outline;
    expect(current()).toEqual([]);
    await drawn();
    expect(current()).toEqual(['Space']);
  });

  it('fills a counter that arrives later, and rests after it', async () => {
    show(text + counter);
    await drawn();
    const words = document.querySelector('[data-ui-counter]')!.firstChild;
    expect(words?.textContent).toBe('1 of 1');
    await drawn();
    expect(document.querySelector('[data-ui-counter]')!.firstChild).toBe(words);
  });

  it('stops after the cleanup', async () => {
    stop();
    show(outline + text);
    await drawn();
    expect(current()).toEqual([]);
  });
});
