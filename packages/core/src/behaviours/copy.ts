import { nextFrame } from './frame.ts';

export const keyboard = [{ key: 'Enter, Space', does: 'Copies the text of the code block' }];

export type TextWriter = { writeText: (text: string) => Promise<void> };

export type CopyOptions = {
  resetMs?: number;
  frame?: (run: () => void) => void;
};

export function bindCopy(
  root: HTMLElement,
  writer: TextWriter | undefined,
  { resetMs = 1500, frame = nextFrame }: CopyOptions = {},
): () => void {
  const button = root.querySelector<HTMLButtonElement>('button');
  const label = root.querySelector<HTMLElement>('[data-ui-copy-label]');
  const live = root.querySelector<HTMLElement>('[data-ui-copy-live] > span');
  const source = root.querySelector<HTMLElement>('pre');
  if (!button || !label || !live || !source || root.dataset.uiBound !== undefined)
    return () => undefined;
  root.dataset.uiBound = '';
  const data = button.dataset;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const reset = (): void => {
    label.textContent = data.label ?? '';
    delete data.state;
    live.textContent = '';
  };
  let stopped = false;
  const show = (state: 'done' | 'error'): void => {
    if (stopped) return;
    const text =
      state === 'done' ? (data.done ?? '') : `${data.errorLabel ?? ''}: ${data.error ?? ''}`;
    label.textContent = text;
    data.state = state;
    live.textContent = '';
    frame(() => {
      live.textContent = text;
    });
    if (state === 'done') timer = setTimeout(reset, resetMs);
  };
  const onClick = (): void => {
    clearTimeout(timer);
    let write: Promise<void>;
    try {
      write = writer
        ? writer.writeText((source.textContent ?? '').trim())
        : Promise.reject(new Error('no writer'));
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
    clearTimeout(timer);
    button.removeEventListener('click', onClick);
    delete root.dataset.uiBound;
  };
}

export function bindCopyButtons(
  root: ParentNode,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): () => void {
  const stops = [...root.querySelectorAll<HTMLElement>('[data-ui-copy]')].map((node) =>
    bindCopy(node, writer, options),
  );
  return () => stops.forEach((stop) => stop());
}
