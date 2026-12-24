import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindAgentAura, setWorking } from './aura.ts';

const page = (content: string): HTMLElement => {
  document.body.innerHTML = `<style>* { background-image: none; background-color: transparent; border: 0 none; border-top-left-radius: 0px }</style><div class="ui-agent-aura" data-ui-aura>${content}<script type="text/x"></script><span role="status" data-ui-working><span>agent-2 works</span></span><span data-part="aura"></span></div>`;
  return document.querySelector('[data-ui-aura]') as HTMLElement;
};
const sized = (size: (node: Element) => number) =>
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    return new DOMRect(0, 0, size(this), size(this));
  });
const edge = 'border: 1px solid rgb(0, 0, 0)';
const lineOf = (root: HTMLElement) => [root.style.borderRadius, root.dataset.noEdge];

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('A-4 the aura takes its corner and its space from the content', () => {
  it('takes the corner of content with a border or a fill', () => {
    for (const look of [edge, 'background-color: rgb(0, 0, 0)']) {
      const root = page(`<div style="${look}; border-top-left-radius: 13px">Report</div>`);
      bindAgentAura(root);
      expect(lineOf(root)).toEqual(['calc(var(--ui-aura-width) * 1 + 13px)', undefined]);
    }
  });

  it('stays apart from content with no edge, with an edge at 1 side only, and from 2 parts', () => {
    for (const content of [
      '<p>The report</p>',
      '<div style="border-left: 1px solid rgb(0, 0, 0)">Note</div>',
      `<button style="${edge}">A</button><button style="${edge}">B</button>`,
      '',
    ]) {
      const root = page(content);
      bindAgentAura(root);
      expect(lineOf(root), content).toEqual(['', '']);
    }
  });

  it('finds the edge in a part that fills the content, and not in a smaller part', () => {
    const card = `<div><article style="${edge}; border-top-left-radius: 13px">Report</article></div>`;
    sized(() => 100);
    const filled = page(card);
    bindAgentAura(filled);
    expect(lineOf(filled)[0]).toContain('13px');
    expect(filled.querySelector('article')?.hasAttribute('data-ui-aura-edge')).toBe(true);
    sized((node) => (node.localName === 'article' ? 40 : 100));
    const smaller = page(card);
    bindAgentAura(smaller);
    expect(lineOf(smaller)).toEqual(['', '']);
  });

  it('looks again when the content gets another size, such as a Menu whose script shows its button', () => {
    let resized = (): void => undefined;
    const observed: Element[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(tell: () => void) {
          resized = tell;
        }
        observe = (part: Element) => observed.push(part);
        disconnect = () => undefined;
      },
    );
    sized((node) => (node.closest('[hidden]') ? 0 : 40));
    const root = page(`<div><button hidden style="${edge}">More</button></div>`);
    bindAgentAura(root);
    expect(root.dataset.noEdge).toBe('');
    expect(observed).toEqual([root.firstElementChild]);
    root.querySelector('button')?.removeAttribute('hidden');
    resized();
    expect(root.dataset.noEdge).toBeUndefined();
    vi.unstubAllGlobals();
  });

  it('leaves the mark of an aura inside its content', () => {
    sized(() => 100);
    const root = page(
      `<p>Text</p><div data-ui-aura><div><i style="${edge}" data-ui-aura-edge></i></div></div>`,
    );
    bindAgentAura(root);
    expect(root.querySelector('i')?.hasAttribute('data-ui-aura-edge')).toBe(true);
  });

  it('gives the corner to the box of a part with a label, and leaves a box with its own edge', () => {
    sized(() => 100);
    const field = page(
      `<div><label>Title</label><div data-part="box"><input style="${edge}; border-top-left-radius: 8px" /></div></div>`,
    );
    bindAgentAura(field);
    const box = field.querySelector<HTMLElement>('[data-part="box"]');
    expect(box?.style.borderRadius).toBe('calc(var(--ui-aura-width) * 1 + 8px)');
    expect(lineOf(field)).toEqual(['', undefined]);
    const own = page(`<form><div data-part="box" style="${edge}"></div></form>`);
    bindAgentAura(own);
    expect(own.querySelector<HTMLElement>('[data-part="box"]')?.style.borderRadius).toBe('');
  });

  it('looks again at the content each time the agent starts, until it is unbound', async () => {
    const root = page('<p>The report</p>');
    const stop = bindAgentAura(root);
    const content = root.querySelector('p') as HTMLElement;
    content.setAttribute('style', `${edge}; border-top-left-radius: 5px`);
    setWorking(root, 'agent-2 writes');
    await vi.waitFor(() => expect(lineOf(root)[0]).toContain('5px'));
    stop();
    setWorking(root, undefined);
    content.setAttribute('style', '');
    setWorking(root, 'agent-2 writes');
    await Promise.resolve();
    expect(lineOf(root)[0]).toContain('5px');
  });
});

it('A-4 looks again at the content after a stop and a start in the same moment', async () => {
  const root = page('<p>The report</p>');
  bindAgentAura(root);
  setWorking(root, 'agent-2 writes');
  await vi.waitFor(() => expect(lineOf(root)).toEqual(['', '']));
  root.querySelector('p')?.setAttribute('style', `${edge}; border-top-left-radius: 5px`);
  setWorking(root, undefined);
  setWorking(root, 'agent-2 writes');
  await vi.waitFor(() => expect(lineOf(root)[0]).toContain('5px'));
});

describe('WCAG 4.1.3 a screen reader reads the words at each start', () => {
  it('puts new words in the status region at each start, also with the same text', async () => {
    const root = page('<p>The report</p>');
    bindAgentAura(root);
    const words = () => root.querySelector('[data-ui-working] > span');
    const before = words();
    root.dataset.working = '';
    await vi.waitFor(() => expect(words()).not.toBe(before));
    const first = words();
    expect(first?.textContent).toBe('agent-2 works');
    setWorking(root, 'agent-2 works');
    await new Promise<void>((done) => queueMicrotask(done));
    expect(words()).toBe(first);
    setWorking(root, undefined);
    await new Promise<void>((done) => queueMicrotask(done));
    setWorking(root, 'agent-2 works');
    await vi.waitFor(() => expect(words()).not.toBe(first));
  });
});

describe('A-4 one function starts and stops the state', () => {
  it('writes the words and the state, and keeps the words when the agent stops', () => {
    const root = page('<p>The report</p>');
    const words = () => root.querySelector('[data-ui-working] > span')?.textContent;
    setWorking(root, 'agent-2 writes a title');
    expect([root.dataset.working, words()]).toEqual(['', 'agent-2 writes a title']);
    setWorking(root, undefined);
    expect([root.dataset.working, words()]).toEqual([undefined, 'agent-2 writes a title']);
  });
});
