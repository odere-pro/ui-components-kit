import { watchLook } from '../../kit/live.ts';
import { paletteNameOf } from '../../kit/tokens.ts';

export const bindInkNames = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-ink-name]')].map((text) =>
    watchLook(text, (look) => {
      const name = paletteNameOf(text.dataset.inkName ?? '', look);
      text.hidden = name === undefined;
      text.textContent = name === undefined ? '' : `Its name in ink: ${name}`;
    }),
  );
  return () => stops.forEach((stop) => stop());
};
