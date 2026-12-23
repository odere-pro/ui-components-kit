import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ICON_SOURCES, SIZES, exportName, sourceFile } from './icon-names.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot = dirname(
  createRequire(import.meta.url).resolve('@fluentui/svg-icons/package.json'),
);

export const ACCESSIBLE_ATTRIBUTES = 'aria-hidden="true" focusable="false" fill="currentColor"';

export const toSvgString = (source) => {
  if (!source.startsWith('<svg ')) throw new Error('unexpected svg source');
  return source.trim().replace('<svg ', `<svg ${ACCESSIBLE_ATTRIBUTES} `);
};

const lines = ICON_SOURCES.flatMap((entry) =>
  SIZES.map((size) => {
    const svg = toSvgString(
      readFileSync(join(packageRoot, 'icons', sourceFile(entry[0], size)), 'utf8'),
    );
    if (/['\\]/.test(svg)) throw new Error('svg holds a quote or a backslash');
    return `export const ${exportName(entry, size)} = '${svg}';`;
  }),
);

writeFileSync(join(root, 'src', 'icons.ts'), `${lines.join('\n')}\n`);
console.log(`icons: ${lines.length} exports written`);
