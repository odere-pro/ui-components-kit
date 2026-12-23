import { watchLook } from '../../kit/live.ts';
import { colourOf, type Look } from '../../kit/tokens.ts';

export const bothModes = (colour: string, { theme }: Look): string => {
  const [light, dark] = (['light', 'dark'] as const).map((mode) =>
    colourOf(colour, { theme, mode, name: mode }),
  );
  return `Light ${String(light)}, dark ${String(dark)}`;
};

export const bindBothModes = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-both-modes]')].map((line) =>
    watchLook(line, (look) => {
      line.textContent = bothModes(line.dataset.bothModes ?? '', look);
    }),
  );
  return () => stops.forEach((stop) => stop());
};
