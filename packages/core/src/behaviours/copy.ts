export const keyboard = [{ key: 'Enter, Space', does: 'Copies the text of the code block' }];

export type TextWriter = { writeText: (text: string) => Promise<void> };

export function bindCopy(
  button: HTMLElement,
  source: HTMLElement,
  writer: TextWriter | undefined,
  resetMs = 1500,
): () => void {
  const data = button.dataset;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const say = (text: string | undefined): void => {
    button.textContent = text ?? '';
  };
  const onClick = (): void => {
    let write: Promise<void>;
    try {
      write = writer
        ? writer.writeText((source.textContent ?? '').trim())
        : Promise.reject(new Error('no writer'));
    } catch (error) {
      write = Promise.reject(error);
    }
    write
      .then(() => say(data.done))
      .catch(() => say(data.fallback))
      .finally(() => {
        clearTimeout(timer);
        timer = setTimeout(() => say(data.label), resetMs);
      });
  };
  button.addEventListener('click', onClick);
  return () => {
    clearTimeout(timer);
    button.removeEventListener('click', onClick);
  };
}
