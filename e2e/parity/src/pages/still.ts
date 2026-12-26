import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const styles = fileURLToPath(new URL('../../../../packages/css/styles', import.meta.url));
const NAME = /@keyframes\s+([\w-]+)/g;

export const animationNames = (): string[] => [
  ...new Set(
    globSync(`${styles}/**/*.css`).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(NAME)].map(([, name = '']) => name),
    ),
  ),
];

export const holdMotion = (names: readonly string[]): void => {
  const still = new CSSStyleSheet();
  still.replaceSync(names.map((name) => `@keyframes ${name} {}`).join('\n'));
  document.adoptedStyleSheets.push(still);
};
