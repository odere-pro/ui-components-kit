import { existsSync, readFileSync } from 'node:fs';

const EXAMPLE = /^(components\/(\w+)\/example\/)\w+Example\.stories\.ts$/;
const SCRIPT = /<script\b[^>]*>[\s\S]*?<\/script>/g;
const HOOK = /\s(id="[^"]+"|data-[\w-]+(?==))/g;

const isRead = (hook: string, script: string): boolean => {
  if (hook.startsWith('id=')) return new RegExp(`['#]${hook.slice(4, -1)}(?![\\w-])`).test(script);
  const key = hook.slice(5).replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
  const isKeyRead = script.includes('dataset') && new RegExp(`\\b${key}\\b`).test(script);
  return script.includes(`[${hook}`) || isKeyRead;
};

export const scriptHooks = (astro: string, svelte: string): string[] => {
  const script = (astro.match(SCRIPT) ?? []).join('\n');
  const found = [...astro.replace(SCRIPT, '').matchAll(HOOK)].map(([, hook = '']) => hook);
  return [...new Set(found)].filter((hook) => isRead(hook, script) && !svelte.includes(hook));
};

export const withoutHooks = (hooks: readonly string[], astroOutline: string): string =>
  hooks.reduce((outline, hook) => {
    const text = hook.startsWith('id=') ? ` ${hook}` : new RegExp(` ${hook}="[^"]*"`);
    const parts = outline.split(text);
    if (parts.length === 1) throw new Error(`the page does not have the hook ${hook}`);
    return parts.join('');
  }, astroOutline);

export const hooksOf = (story: string, astroSrc: string, svelteSrc: string): string[] => {
  const [, folder, name] = EXAMPLE.exec(story) ?? [];
  if (folder === undefined || name === undefined) return [];
  const files = [`${astroSrc}/${folder}${name}.astro`, `${svelteSrc}/${folder}${name}.svelte`];
  if (!files.every((file) => existsSync(file))) return [];
  const [astro = '', svelte = ''] = files.map((file) => readFileSync(file, 'utf8'));
  return scriptHooks(astro, svelte);
};
