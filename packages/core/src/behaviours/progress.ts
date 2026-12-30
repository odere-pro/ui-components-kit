import { bindActionButton } from './shared/action-button.ts';
import { bindEach, rootsOf } from './shared/bind.ts';

export function percentRead(y: number, height: number, view: number): number {
  const room = height - view;
  if (room <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((100 * y) / room)));
}

export function clampValue(value: number, max: number): number {
  if (!(max > 0)) throw new RangeError(`max: ${max} is not above 0`);
  if (Number.isNaN(value)) throw new RangeError('value: NaN is not a number');
  return Math.min(max, Math.max(0, value));
}

export function fillTemplate(template: string, percent: number): string {
  return template.replace('{percent}', String(percent));
}

export function bindProgress(box: HTMLElement): (percent: number) => void {
  const bar = box.querySelector('progress');
  const out = box.querySelector('[data-ui-progress-text]');
  const template = box.dataset.text ?? '{percent}';
  return (percent) => {
    const text = fillTemplate(template, percent);
    if (bar) {
      bar.value = clampValue((percent * bar.max) / 100, bar.max);
      bar.setAttribute('aria-valuetext', text);
    }
    if (out) out.textContent = text;
  };
}

export function watchProgress(scope: ParentNode, win: Window): () => void {
  const paints = rootsOf(scope, '[data-ui-progress]').map(bindProgress);
  const update = (): void => {
    const percent = percentRead(
      win.scrollY,
      win.document.documentElement.scrollHeight,
      win.innerHeight,
    );
    paints.forEach((paint) => paint(percent));
  };
  let frame = 0;
  const onScroll = (): void => {
    if (frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('resize', update);
  update();
  return () => {
    win.cancelAnimationFrame(frame);
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', update);
  };
}

export const bindProgressStop = (root: HTMLElement): (() => void) => bindActionButton(root, 'stop');

export const bindProgressStops = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-progress-stop]', bindProgressStop);
