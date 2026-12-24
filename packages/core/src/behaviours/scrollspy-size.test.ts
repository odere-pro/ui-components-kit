import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindScrollspy } from './scrollspy.ts';

const rect = (top: number) => () => ({ top, bottom: top + 1000 }) as DOMRect;
const frame = () => new Promise(requestAnimationFrame);

let resized: () => void;
let observed: Element[];

beforeEach(() => {
  observed = [];
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(tell: () => void) {
        resized = tell;
      }
      observe = (part: Element) => observed.push(part);
      disconnect = () => (observed = []);
    },
  );
  document.body.innerHTML = `
    <nav data-toc="1"><a href="#space">Space</a><a href="#agent">Agent</a></nav>
    <main><section class="ui-part" data-part="1">
      <section data-section id="space"></section><section data-section id="agent"></section>
    </section></main>`;
  document.querySelector('.ui-part')!.getBoundingClientRect = rect(-200);
  document.getElementById('space')!.getBoundingClientRect = rect(-150);
  document.getElementById('agent')!.getBoundingClientRect = rect(120);
});

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '#');
});

const current = () => document.querySelector('[aria-current]')?.textContent;

describe('the scrollspy on a page that changes its height', () => {
  it('marks the section in view again, with no scroll', async () => {
    const stop = bindScrollspy(document, window);
    expect(current()).toBe('Agent');
    expect(observed).toEqual([document.body]);
    document.getElementById('agent')!.getBoundingClientRect = rect(406);
    resized();
    await frame();
    expect(current()).toBe('Space');
    stop();
  });

  it('stops after the cleanup', async () => {
    const stop = bindScrollspy(document, window);
    document.getElementById('agent')!.getBoundingClientRect = rect(406);
    resized();
    stop();
    await frame();
    expect(current()).toBe('Agent');
    expect(observed).toEqual([]);
  });
});
