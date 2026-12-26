import { compose, errorRetry, previewDecisions, summary } from '@odere-pro/ui-components-kit-core';
import { messages, workingTexts } from './case-data.ts';
import { caseSteps, hints } from './case-steps.ts';
import { bindLogToggle } from '../../../compositions/shared/log-toggle.ts';

const PLAY_MS = 6000;
const LAST = caseSteps.length;

type Timer = Pick<Window, 'setInterval' | 'clearInterval'>;

const one = <T extends HTMLElement>(scope: ParentNode, selector: string): T => {
  const found = scope.querySelector<T>(selector);
  if (found === null) throw new Error(`AgentCase: no ${selector}`);
  return found;
};

const isOff = (button: HTMLButtonElement): boolean =>
  button.getAttribute('aria-disabled') === 'true';

const freshCopy = (stage: HTMLElement): (() => Node[]) => {
  const copy = stage.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[data-ui-bound]').forEach((part) => part.removeAttribute('data-ui-bound'));
  return () => [...(copy.cloneNode(true) as HTMLElement).childNodes];
};

export const bindCase = (root: HTMLElement, timer: Timer = window): (() => void) => {
  const stage = one(root, '[data-case-stage]');
  const play = one<HTMLButtonElement>(root, 'button[data-value="play"]');
  const next = one<HTMLButtonElement>(root, 'button[data-value="next"]');
  const hint = one(root, '[data-case-hint]');
  const fresh = freshCopy(stage);
  let step = 1;
  let playing: number | undefined;
  let stops: (() => void)[] = [];

  const composer = (): HTMLElement => one(stage, '[data-ui-composer]');
  const field = (): HTMLTextAreaElement => one(stage, 'textarea');

  const setPlaying = (on: boolean): void => {
    if (playing !== undefined) timer.clearInterval(playing);
    playing = on ? timer.setInterval(advance, PLAY_MS) : undefined;
    one(play, '[data-part="label"]').textContent = on ? 'Pause' : 'Play';
  };

  const write = (text: string): void => {
    field().value = text;
    field().dispatchEvent(new Event('input', { bubbles: true }));
  };

  const setOff = (off: boolean): void =>
    [next, play].forEach((button) => button.setAttribute('aria-disabled', String(off)));

  const show = (to: number): void => {
    const held = root.ownerDocument.activeElement;
    step = to;
    hint.textContent = '';
    for (const part of root.querySelectorAll<HTMLElement>('[data-from]'))
      part.hidden = step < Number(part.dataset.from) || step > Number(part.dataset.to);
    for (const row of stage.querySelectorAll<HTMLDetailsElement>(
      '[data-open-first]:not([hidden]) li:first-child > details',
    ))
      row.open = true;
    compose.setWorking(composer(), workingTexts[step]);
    const message = messages[step];
    if (message !== undefined) write(message);
    setOff(step === LAST);
    if (step === LAST) setPlaying(false);
    const chat = one(stage, '[data-case-chat]');
    chat.scrollTo({ top: chat.scrollHeight, behavior: 'instant' });
    if (stage.contains(held) && held?.closest('[hidden]')) field().focus({ preventScroll: true });
  };

  function advance(): void {
    const held = root.ownerDocument.activeElement;
    if (step === 1 || step === 4) {
      if (field().value.trim() === '') write(messages[step] ?? '');
      one(stage, 'button[data-value="send"]').click();
    } else if (step === 6) one(stage, 'button[data-value="retry"]').click();
    else if (step === 8) one(stage, 'button[data-value="apply"]').click();
    else if (step < LAST) show(step + 1);
    if (held instanceof HTMLElement && held.isConnected) held.focus({ preventScroll: true });
  }

  const bindStage = (): void => {
    stops.forEach((stop) => stop());
    stops = [
      compose.bindComposers(stage),
      errorRetry.bindErrorNotes(stage),
      previewDecisions.bindChangePreviews(stage),
      summary.bindSummaries(stage),
    ];
  };

  const restart = (): void => {
    setPlaying(false);
    stage.replaceChildren(...fresh());
    bindStage();
    show(1);
  };

  const onSend = (event: Event): void => {
    const bubble = stage.querySelector(`[data-case-said="${step}"]`);
    if (bubble === null || step === LAST) {
      event.preventDefault();
      hint.textContent = hints.early;
      return;
    }
    bubble.textContent = (event as CustomEvent<{ text: string }>).detail.text;
    show(step + 1);
  };
  const onStop = (): void => {
    setPlaying(false);
    compose.setWorking(composer(), undefined);
    hint.textContent = hints.stop;
  };
  const onDiscard = (): void => {
    setPlaying(false);
    setOff(true);
    hint.textContent = hints.discard;
  };
  const goOn = (): void => show(step + 1);
  const onControl = (event: Event): void => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button[data-value]');
    if (button === null || isOff(button)) return;
    const action = button.dataset.value;
    if (action === 'next') {
      setPlaying(false);
      advance();
    }
    if (action === 'play') {
      const start = playing === undefined;
      setPlaying(start);
      if (start) advance();
    }
    if (action === 'restart') restart();
  };

  const controls = one(root, '[data-case-controls]');
  const events = [
    [controls, 'click', onControl],
    [stage, 'send', onSend],
    [stage, 'stop', onStop],
    [stage, 'retry', goOn],
    [stage, 'apply', goOn],
    [stage, 'discard', onDiscard],
  ] as const;
  events.forEach(([target, name, handle]) => target.addEventListener(name, handle));
  const stopLog = bindLogToggle(stage);
  controls.hidden = false;
  bindStage();
  show(1);
  return () => {
    setPlaying(false);
    stops.forEach((stop) => stop());
    stopLog();
    controls.hidden = true;
    events.forEach(([target, name, handle]) => target.removeEventListener(name, handle));
  };
};

export const bindCases = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-agent-case]')]
    .filter((root) => root.dataset.caseBound === undefined)
    .map((root) => {
      root.dataset.caseBound = '';
      const stop = bindCase(root);
      return () => {
        stop();
        delete root.dataset.caseBound;
      };
    });
  return () => stops.forEach((stop) => stop());
};
