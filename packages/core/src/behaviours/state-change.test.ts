import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setAgentState } from './state-change.ts';

const MARK = '<span aria-hidden="true"></span>';
const agentState = (state: string, inner: string): string =>
  `<span class="ui-agent-state" data-state="${state}">${inner}</span>`;
const working = agentState(
  'working',
  `${MARK}<span>Working</span> <span>Reads the order list</span>`,
);
const card = `<article data-ui-task-card class="ui-task-card"><header>${agentState('working', `${MARK}<span>Working</span>`)}
  <span>4 min</span></header><h3>Count only the open orders</h3></article>`;

const page = (html: string): HTMLElement[] => {
  document.body.innerHTML = html;
  return [...document.body.querySelectorAll<HTMLElement>('.ui-agent-state')];
};

const textsOf = (root: HTMLElement | undefined): (string | null)[] =>
  [...(root?.querySelectorAll(':scope > span:not([aria-hidden])') ?? [])].map(
    (part) => part.textContent,
  );

beforeEach(() => document.body.replaceChildren());

describe('C-9 setAgentState sets the state of an AgentState', () => {
  it('writes the state and its word, and takes the old step away', () => {
    const [root] = page(working);
    setAgentState(root as HTMLElement, { state: 'done', label: 'Done' });
    expect(root?.dataset.state).toBe('done');
    expect(textsOf(root)).toEqual(['Done', '']);
    expect(root?.textContent.trim()).toBe('Done');
  });

  it('writes a new step into the step that is there, and adds one with a space before it', () => {
    const [root] = page(working);
    setAgentState(root as HTMLElement, { state: 'working', label: 'Working', step: 'Writes' });
    expect(root?.textContent).toBe('Working Writes');
    const [bare] = page(agentState('done', `${MARK}<span>Done</span>`));
    for (const step of ['Reads', 'Writes'])
      setAgentState(bare as HTMLElement, { state: 'working', label: 'Working', step });
    expect(bare?.textContent).toBe('Working Writes');
    expect(textsOf(bare)).toEqual(['Working', 'Writes']);
  });

  it('gives an error its icon and each other state its mark, 1 time each', () => {
    const [root] = page(working);
    for (const state of ['error', 'done', 'error', 'working'] as const)
      setAgentState(root as HTMLElement, { state, label: 'Word' });
    expect(root?.querySelectorAll(':scope > svg[aria-hidden="true"]')).toHaveLength(1);
    expect(root?.querySelectorAll(':scope > span[aria-hidden="true"]')).toHaveLength(1);
    const [stopped] = page(agentState('error', '<svg aria-hidden="true"></svg><span>Error</span>'));
    setAgentState(stopped as HTMLElement, { state: 'done', label: 'Done' });
    expect(stopped?.firstElementChild?.matches('span[aria-hidden="true"]')).toBe(true);
  });

  it('keeps each node of the page, so Svelte and React can still change it', () => {
    const [root] = page(working);
    const label = root?.querySelectorAll('span')[1]?.firstChild;
    const nodes = [...(root?.childNodes ?? [])];
    setAgentState(root as HTMLElement, { state: 'error', label: 'Error' });
    expect(nodes.every((node) => node.parentNode === root)).toBe(true);
    expect(label?.textContent).toBe('Error');
    expect(label?.isConnected).toBe(true);
  });

  const reads = { state: 'working', label: 'Working', step: 'Reads' } as const;
  const turn = () => new Promise((done) => setTimeout(done));

  it('takes its own step away when Svelte or React changes the state or adds a step', async () => {
    const [root] = page(agentState('working', `${MARK}<span>Working</span>`));
    setAgentState(root as HTMLElement, reads);
    await turn();
    expect(root?.textContent).toBe('Working Reads');
    root?.insertAdjacentHTML('beforeend', ' <span>Writes</span>');
    await turn();
    expect(textsOf(root)).toEqual(['Working', 'Writes']);
    root?.lastElementChild?.remove();
    setAgentState(root as HTMLElement, reads);
    if (root) root.dataset.state = 'done';
    await turn();
    expect(root?.textContent.trim()).toBe('Working');
  });

  it('writes its own step again when a change and a new call come together', async () => {
    const [root] = page(agentState('working', `${MARK}<span>Working</span>`));
    setAgentState(root as HTMLElement, reads);
    root?.insertAdjacentHTML('beforeend', ' <span>Writes</span>');
    setAgentState(root as HTMLElement, { ...reads, step: 'Counts' });
    await turn();
    expect(textsOf(root)).toEqual(['Working', 'Counts']);
  });

  it('moves the band again for a new step, and not for the same step', () => {
    const [root] = page(working);
    const band = { cancel: vi.fn(), play: vi.fn() };
    const step = root?.querySelectorAll<HTMLElement>('span')[2] as HTMLElement;
    step.getAnimations = () => [band as unknown as Animation];
    const set = (text: string) =>
      setAgentState(root as HTMLElement, { state: 'working', label: 'Working', step: text });
    set('Reads the order list');
    expect(band.play).not.toHaveBeenCalled();
    set('Writes the report');
    expect(band.cancel).toHaveBeenCalledOnce();
    expect(band.play).toHaveBeenCalledOnce();
  });
});

describe('C-9 1 call sets a TaskCard and an AgentState together', () => {
  it('sets each place of a list, and leaves the rest of the card', () => {
    const [first, second] = page(card + working);
    const place = document.querySelector('article') as HTMLElement;
    setAgentState([place, second as HTMLElement], { state: 'error', label: 'Error' });
    for (const root of [first, second]) {
      expect(root?.dataset.state).toBe('error');
      expect(root?.textContent.trim()).toBe('Error');
    }
    expect(place.querySelector('header > span:last-child')?.textContent).toBe('4 min');
    expect(place.querySelector('h3')?.textContent).toBe('Count only the open orders');
  });

  it('gives the step to the AgentState only, because a TaskCard has no step', () => {
    const [first, second] = page(card + working);
    setAgentState([first as HTMLElement, second as HTMLElement], {
      state: 'working',
      label: 'Works',
      step: 'Writes',
    });
    expect(textsOf(first)).toEqual(['Works']);
    expect(textsOf(second)).toEqual(['Works', 'Writes']);
  });

  it('changes nothing when a value is wrong or a place has no AgentState', () => {
    const [root] = page(`${working}<p>No state</p>`);
    const before = document.body.innerHTML;
    const places = [root as HTMLElement, document.querySelector('p') as HTMLElement];
    expect(() => setAgentState(places, { state: 'done', label: 'Done' })).toThrow(
      'setAgentState: the element is no AgentState and holds none',
    );
    expect(() => setAgentState(places, { state: 'done', label: ' ' })).toThrow(
      'setAgentState: label: the text is empty',
    );
    expect(() => setAgentState(places, { state: 'asleep' as 'done', label: 'Asleep' })).toThrow(
      'setAgentState: state: "asleep" is not an agent state',
    );
    expect(document.body.innerHTML).toBe(before);
    setAgentState([], { state: 'done', label: 'Done' });
    expect(document.body.innerHTML).toBe(before);
  });
});
