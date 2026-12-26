const hide = (event: Event): void => event.stopImmediatePropagation();

const leave = (frame: HTMLIFrameElement): void => {
  const story = frame.contentWindow;
  for (const name of ['blur', 'focusout']) story?.addEventListener(name, hide, true);
  frame.blur();
  for (const name of ['blur', 'focusout']) story?.removeEventListener(name, hide, true);
};

export const keepUserFocus = (page: Window) => {
  const root = page.document;
  let isInStory = false;
  let playing = 0;
  let last: HTMLElement | undefined;

  const giveBack = (): void => {
    const frame = root.activeElement;
    if (isInStory || playing > 0 || frame?.localName !== 'iframe') return;
    leave(frame as HTMLIFrameElement);
    if (last?.isConnected) last.focus({ preventScroll: true });
  };

  root.addEventListener('focusin', ({ target }) => {
    if ((target as HTMLElement).localName !== 'iframe') last = target as HTMLElement;
  });
  root.addEventListener('pointerdown', () => (isInStory = false), true);
  root.addEventListener('keydown', ({ key }) => (isInStory = key === 'Tab'), true);
  root.addEventListener('keyup', () => (isInStory = false), true);
  page.addEventListener('blur', () => setTimeout(giveBack));

  return {
    watch: (story: Document): void => {
      story.addEventListener('pointerdown', ({ isTrusted }) => (isInStory ||= isTrusted), true);
    },
    during: async (play: () => Promise<void>): Promise<void> => {
      playing += 1;
      try {
        await play();
      } finally {
        playing -= 1;
        giveBack();
      }
    },
  };
};
