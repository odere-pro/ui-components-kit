import { existsSync, globSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { isPrivate } from './repo.mjs';

const IMPORT = /(?:from|import)\s*['"](\.[^'"]+)['"]/g;
const CODE = '{astro,svelte,ts,tsx}';
export const ENDINGS = { astro: 'astro', svelte: 'svelte', react: 'tsx' };

const missingIn = (dir, ext) => {
  const name = basename(dir);
  const needed = [
    `${name}.${ext}`,
    `${name}.test.ts`,
    `example/${name}.${ext}`,
    `example/${name}Example.stories.ts`,
  ];
  const missing = needed.filter((path) => !existsSync(join(dir, path)));
  const stories = [`${name}.stories.ts`, `stories/${name}.stories.ts`];
  const found = stories.filter((path) => existsSync(join(dir, path)));
  return [
    ...missing.map((path) => `${name} has no ${path}`),
    ...(found.length === 1 ? [] : [`${name} needs 1 of ${stories.join(' and ')}`]),
  ];
};

const usersOf = (source) => {
  const users = new Map();
  for (const file of globSync(`**/*.${CODE}`, { cwd: source }))
    for (const [, path] of readFileSync(join(source, file), 'utf8').matchAll(IMPORT)) {
      const used = relative(source, resolve(source, dirname(file), path));
      if (!used.startsWith('test/')) continue;
      const user = file.split('/').slice(0, 2).join('/');
      users.set(used, (users.get(used) ?? new Set()).add(user));
    }
  return users;
};

const strayHelpers = (source) =>
  [...usersOf(source)]
    .filter(([, users]) => users.size === 1)
    .map(([file, users]) => [file, [...users][0]])
    .filter(([, user]) => existsSync(join(source, user, `${basename(user)}.test.ts`)))
    .map(([file, user]) => `src/${file} is used by src/${user} only. Move it to that folder`);

export const folderProblems = (root, library) => {
  const base = join(root, 'packages', library);
  const ending = ENDINGS[library];
  const examples = join(base, 'examples');
  const outside = existsSync(examples)
    ? readdirSync(examples).filter((name) => name !== 'patterns')
    : [];
  return [
    ...globSync('src/components/*/', { cwd: base })
      .sort()
      .flatMap((dir) => missingIn(join(base, dir), ending)),
    ...outside.map((name) => `examples/${name} is outside the folder of its component`),
    ...(isPrivate(root, library) ? [] : strayHelpers(join(base, 'src'))),
  ].map((problem) => `packages/${library}: ${problem}`);
};
