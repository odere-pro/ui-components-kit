import { aura } from '@odere-pro/ui-components-kit-core';
import { find } from '../../compositions/shared/find.ts';
import { placeOf, read, setHelp, write } from './fields.ts';
import { steps } from './data.ts';

type Agent = {
  start: () => Promise<void>;
  stop: () => void;
  putBack: () => void;
  keep: () => void;
  keepOwn: (name: string) => void;
};

const fieldsOf = (count: number): string =>
  count === 0 ? 'no field' : count === 1 ? '1 field' : `${String(count)} fields`;

export const agentOf = (
  root: HTMLElement,
  signal: AbortSignal,
  answer: () => Promise<void>,
  onWork: (works: boolean) => void,
): Agent => {
  const card = find(root, '[data-agent]');
  const buttonOf = (value: string) => find(card, `button[data-value="${value}"]`);
  const [fill, stop, back] = [buttonOf('fill'), buttonOf('stop'), buttonOf('put-back')];
  const state = find(card, '[data-state="working"]');
  const result = find(card, '[data-result]');
  const before = new Map<string, string[]>();
  const own = new Set<string>();
  let run: AbortController | undefined;
  let isWriting = false;

  const put = (name: string, value: readonly string[]): void => {
    isWriting = true;
    write(placeOf(root, name), value);
    isWriting = false;
  };

  const show = (text: string): void => {
    const works = run !== undefined;
    const wasInside = card.contains(document.activeElement);
    state.hidden = !works;
    stop.hidden = !works;
    fill.hidden = works || before.size === steps.length;
    back.hidden = works || before.size === 0;
    result.textContent = text;
    result.hidden = text === '';
    onWork(works);
    if (wasInside) [stop, back, fill].find(({ hidden }) => !hidden)?.focus();
  };

  const isStopped = (now: AbortController): boolean => now.signal.aborted || signal.aborted;

  const fillField = async (now: AbortController, step: (typeof steps)[number]): Promise<void> => {
    const { name, words, value } = step;
    const place = placeOf(root, name);
    find(state, ':scope > span:last-child').textContent = words;
    setHelp(place, words);
    aura.setWorking(place, words);
    await Promise.race([
      answer(),
      new Promise((done) => now.signal.addEventListener('abort', done, { once: true })),
    ]);
    aura.setWorking(place, undefined);
    setHelp(place);
    if (isStopped(now) || own.has(name)) return;
    before.set(name, read(place));
    put(name, value);
    setHelp(place, 'Filled by agent-2');
  };

  return {
    start: async () => {
      if (run) return;
      const now = new AbortController();
      run = now;
      own.clear();
      show('');
      for (const step of steps) {
        if (isStopped(now)) break;
        if (!before.has(step.name) && !own.has(step.name)) await fillField(now, step);
      }
      run = undefined;
      if (signal.aborted) return;
      const filled = fieldsOf(before.size);
      show(
        now.signal.aborted
          ? `You stopped agent-2. It filled ${filled}.`
          : `agent-2 filled ${filled}. Check them before you plan the delivery.`,
      );
    },
    stop: () => run?.abort(),
    putBack: () => {
      for (const [name, value] of before) {
        put(name, value);
        setHelp(placeOf(root, name));
      }
      before.clear();
      show('Your own values are back.');
    },
    keep: () => {
      for (const name of before.keys()) setHelp(placeOf(root, name));
      before.clear();
      show('');
    },
    keepOwn: (name) => {
      if (isWriting) return;
      own.add(name);
      if (!before.delete(name)) return;
      setHelp(placeOf(root, name));
      if (!run) show(before.size === 0 ? '' : (result.textContent ?? ''));
    },
  };
};
