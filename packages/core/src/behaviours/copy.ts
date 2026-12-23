import { bindEach, bindOnce } from './shared/bind.ts';
import { dropMessage, say } from './shared/status.ts';

export const keyboard = [{ key: 'Enter, Space', does: 'Copies the text of the code block' }];

export type TextWriter = { writeText: (text: string) => Promise<void> };

export type CopyOptions = {
  resetMs?: number;
  frame?: (run: () => void) => void;
};

const codeOf = (source: HTMLElement): string =>
  (source.textContent ?? '').replace(/^\s*\n/, '').trimEnd();

export function bindCopy(
  root: HTMLElement,
  writer: TextWriter | undefined,
  { resetMs = 1500, frame }: CopyOptions = {},
): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button');
    const label = root.querySelector<HTMLElement>('[data-ui-copy-label]');
    const live = root.querySelector<HTMLElement>('[data-ui-copy-live] > span');
    const source = root.querySelector<HTMLElement>('pre');
    if (!button || !label || !live || !source) return undefined;
    const data = button.dataset;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const reset = (): void => {
      clearTimeout(timer);
      label.textContent = data.label ?? '';
      delete data.state;
      dropMessage(live);
      live.textContent = '';
    };
    const show = (state: 'done' | 'error'): void => {
      if (stopped) return;
      const text =
        state === 'done' ? (data.done ?? '') : `${data.errorLabel ?? ''}: ${data.error ?? ''}`;
      clearTimeout(timer);
      label.textContent = text;
      data.state = state;
      say(live, text, frame);
      if (state === 'done') timer = setTimeout(reset, resetMs);
    };
    const onClick = (): void => {
      clearTimeout(timer);
      let write: Promise<void>;
      try {
        write = writer ? writer.writeText(codeOf(source)) : Promise.reject(new Error('no writer'));
      } catch (error) {
        write = Promise.reject(error);
      }
      write.then(
        () => show('done'),
        () => show('error'),
      );
    };
    button.addEventListener('click', onClick);
    button.hidden = false;
    return () => {
      stopped = true;
      button.removeEventListener('click', onClick);
      reset();
      button.hidden = true;
    };
  });
}

export const bindCopyButtons = (
  scope: ParentNode,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): (() => void) => bindEach(scope, '[data-ui-copy]', (root) => bindCopy(root, writer, options));
