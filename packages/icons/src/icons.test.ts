import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import * as library from './index.ts';
import { ICON_SOURCES, SIZES, exportName, sourceFile } from '../scripts/icon-names.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const packageDir = join(here, '..');
const repoRoot = join(packageDir, '..', '..');
const fluentRoot = dirname(
  createRequire(import.meta.url).resolve('@fluentui/svg-icons/package.json'),
);
const exportsOf = library as Record<string, unknown>;
const manifest = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8'));
const sizeSuffix = /^(.+?)(16|20)$/;
const SWAPPED_FILES: Record<string, Record<string, string>> = {
  shareIos: { 16: 'share_16_regular', 20: 'share_ios_20_regular' },
  panelBottom: { 16: 'layout_row_two_16_regular', 20: 'panel_bottom_20_regular' },
  windowConsole: { 16: 'window_dev_tools_16_regular', 20: 'window_console_20_regular' },
};
const iconExports = Object.entries(exportsOf).filter(
  ([name]) => sizeSuffix.test(name) && !['sm', 'md', 'lg'].includes(name),
);

describe('M-2 icon names', () => {
  test('74 names, each with an SVG string at 16 and at 20 px', () => {
    expect(ICON_SOURCES).toHaveLength(74);
    expect(SIZES).toEqual([16, 20]);
    for (const entry of ICON_SOURCES) {
      for (const size of SIZES) {
        const value = exportsOf[exportName(entry, size)];
        expect(typeof value).toBe('string');
        expect(value as string).toMatch(new RegExp(`^<svg [^>]*width="${size}" height="${size}"`));
        expect(value as string).toMatch(/<\/svg>$/);
      }
    }
    expect(iconExports).toHaveLength(148);
    expect(new Set(iconExports.map(([name]) => name.replace(sizeSuffix, '$1'))).size).toBe(74);
  });

  test('the names are the names of the design rule M-2', () => {
    const rule = readFileSync(join(repoRoot, 'docs', 'design', 'icons.md'), 'utf8');
    const section = rule.split('## The 74 icon names (M-2)')[1].split('\n## ')[0];
    const rows = section.split('\n').filter((line) => line.startsWith('| '));
    const listed = [...rows.join('\n').matchAll(/`([a-z0-9_]+)`/g)].map((match) => match[1]);
    const ours = ICON_SOURCES.map((entry) => entry[0]).filter((source) => source !== 'search');
    expect(new Set(listed)).toEqual(new Set(ours));
    expect(listed).toHaveLength(73);
  });

  test('M-2 names the 16 px swap of share, terminal and panel bottom', () => {
    const rule = readFileSync(join(repoRoot, 'docs', 'design', 'icons.md'), 'utf8');
    const section = rule.split('## The 74 icon names (M-2)')[1].split('\n## ')[0];
    for (const file of Object.values(SWAPPED_FILES).flatMap((sizes) => Object.values(sizes))) {
      expect(section).toContain(`\`${file}\``);
    }
  });

  test('each drawing equals the drawing in the pinned package', () => {
    for (const entry of ICON_SOURCES) {
      for (const size of SIZES) {
        const file = join(fluentRoot, 'icons', sourceFile(entry[0], size));
        const drawing = readFileSync(file, 'utf8')
          .match(/<path [^>]*\/>/g)
          ?.join('');
        expect(drawing).toBeTruthy();
        expect(exportsOf[exportName(entry, size)] as string).toContain(drawing as string);
      }
    }
  });

  test('at 16 px share, terminal and panel bottom hold another Fluent drawing, at 20 px their own', () => {
    for (const [base, sizes] of Object.entries(SWAPPED_FILES)) {
      for (const [size, file] of Object.entries(sizes)) {
        const drawing = readFileSync(join(fluentRoot, 'icons', `${file}.svg`), 'utf8')
          .match(/<path [^>]*\/>/g)
          ?.join('');
        expect(drawing).toBeTruthy();
        const value = exportsOf[`${base}${size}`] as string;
        expect(value).toContain(drawing as string);
        expect(value).toMatch(new RegExp(`^<svg [^>]*width="${size}" height="${size}"`));
      }
    }
  });

  test('TODO.md has 0 open items', () => {
    const todo = readFileSync(join(packageDir, 'TODO.md'), 'utf8');
    expect(todo).toContain('**Bottom line:** 0 open items.');
    expect(todo.split('\n').filter((line) => /^\| (?!Item |---)/.test(line))).toEqual([]);
  });
});

describe('M-1 label rule', () => {
  test('each SVG string has aria-hidden true and focusable false by default', () => {
    for (const [, value] of iconExports) {
      expect(value).toContain('aria-hidden="true"');
      expect(value).toContain('focusable="false"');
      expect(value).toContain('fill="currentColor"');
    }
  });
});

describe('package form', () => {
  test('sideEffects is false and each icon is a separate named export', () => {
    expect(manifest.sideEffects).toBe(false);
    expect(exportsOf.default).toBeUndefined();
    const source = readFileSync(join(here, 'icons.ts'), 'utf8');
    const declarations = source.match(/^export const [a-zA-Z0-9]+ =\s*'<svg [^']*<\/svg>';$/gm);
    expect(declarations).toHaveLength(148);
    expect(source.match(/^export /gm)).toHaveLength(148);
  });

  test('@fluentui/svg-icons is a dev dependency with an exact version', () => {
    expect(manifest.devDependencies['@fluentui/svg-icons']).toMatch(/^\d+\.\d+\.\d+$/);
    expect(manifest.dependencies ?? {}).toEqual({});
    const pinned = JSON.parse(readFileSync(join(fluentRoot, 'package.json'), 'utf8')).version;
    expect(pinned).toBe(manifest.devDependencies['@fluentui/svg-icons']);
  });

  test('the size scale stays', () => {
    expect(library.iconSizes).toEqual({ sm: 16, md: 20 });
    expect(library.iconSize('md')).toBe(20);
  });
});
