import { bindEach, bindOnce } from './shared/bind.ts';
import { dropMessage, say } from './shared/status.ts';

export const keyboard = [
  { key: 'Enter, Space', does: 'Copies the text of the code block or the command' },
];

export type TextWriter = { writeText: (text: string) => Promise<void> };

export type CopyOptions = {
  resetMs?: number;
  frame?: (run: () => void) => void;
};

const codeOf = (source: HTMLElement): string =>
  (source.textContent ?? '').replace(/^\s*\n/, '').trimEnd();

type State = 'done' | 'error';

type Parts = {
  button: HTMLElement;
  live: HTMLElement;
  read: () => string;
  draw: (text?: string, state?: State) => void;
};

const writeTo = (writer: TextWriter | undefined, text: string): Promise<void> => {
  try {
    return writer ? writer.writeText(text) : Promise.reject(new Error('no writer'));
  } catch (error) {
    return Promise.reject(error);
  }
};

function bindPress(
  { button, live, read, draw }: Parts,
  writer: TextWriter | undefined,
  { resetMs = 1500, frame }: CopyOptions,
): () => void {
  const data = button.dataset;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;
  const reset = (): void => {
    clearTimeout(timer);
    draw();
    delete data.state;
    dropMessage(live);
    live.textContent = '';
  };
  const show = (state: State): void => {
    if (stopped) return;
    const text =
      state === 'done' ? (data.done ?? '') : `${data.errorLabel ?? ''}: ${data.error ?? ''}`;
    clearTimeout(timer);
    draw(text, state);
    data.state = state;
    say(live, text, frame);
    if (state === 'done') timer = setTimeout(reset, resetMs);
  };
  const onClick = (): void => {
    clearTimeout(timer);
    writeTo(writer, read()).then(
      () => show('done'),
      () => show('error'),
    );
  };
  button.addEventListener('click', onClick);
  return () => {
    stopped = true;
    button.removeEventListener('click', onClick);
    reset();
  };
}

export function bindCopy(
  root: HTMLElement,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button');
    const label = root.querySelector<HTMLElement>('[data-ui-copy-label]');
    const live = root.querySelector<HTMLElement>('[data-ui-copy-live] > span');
    const source = root.querySelector<HTMLElement>('pre');
    if (!button || !label || !live || !source) return undefined;
    const draw = (text = button.dataset.label ?? ''): void => void (label.textContent = text);
    const stop = bindPress({ button, live, read: () => codeOf(source), draw }, writer, options);
    button.hidden = false;
    return () => {
      stop();
      button.hidden = true;
    };
  });
}

export const bindCopyButtons = (
  scope: ParentNode,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): (() => void) => bindEach(scope, '[data-ui-copy]', (root) => bindCopy(root, writer, options));

const buttonFor = (code: HTMLElement): HTMLButtonElement => {
  const button = document.createElement('button');
  button.type = 'button';
  for (const { name, value } of code.attributes) button.setAttribute(name, value);
  return button;
};

const bindCommandButton = (
  button: HTMLElement,
  writer: TextWriter | undefined,
  options: CopyOptions,
): (() => void) =>
  bindOnce(button, () => {
    const command = button.querySelector<HTMLElement>('[data-part="command"]');
    const result = button.querySelector<HTMLElement>('[data-part="result"]');
    const live = button.nextElementSibling;
    if (!command || !result || !(live instanceof HTMLElement)) return undefined;
    const read = (): string => command.textContent.trim();
    const draw = (text = '', state?: State): void =>
      void (result.textContent = state === 'error' ? text : '');
    return bindPress({ button, live, read, draw }, writer, options);
  });

export function bindInlineCommand(
  root: HTMLElement,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): () => void {
  if (root instanceof HTMLButtonElement) return bindCommandButton(root, writer, options);
  const label = root.querySelector<HTMLElement>(':scope > [hidden]');
  const button = buttonFor(root);
  button.append(...root.childNodes);
  root.replaceWith(button);
  if (label) label.hidden = false;
  const stop = bindCommandButton(button, writer, options);
  return () => {
    stop();
    if (label) label.hidden = true;
    root.append(...button.childNodes);
    button.replaceWith(root);
  };
}

export const bindInlineCommands = (
  scope: ParentNode,
  writer: TextWriter | undefined,
  options: CopyOptions = {},
): (() => void) =>
  bindEach(scope, '[data-ui-inline-command]', (root) => bindInlineCommand(root, writer, options));
