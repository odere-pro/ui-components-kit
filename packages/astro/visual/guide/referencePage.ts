import { readFileSync } from 'node:fs';
import type { Page } from 'playwright';
import { withFixedHeight } from '../fixedHeight.ts';

export type GuideFonts = { sans: string; mono: string };

const VIEWPORT = { width: 1440, height: 900 };

const fontOf = (path: string) =>
  readFileSync(new URL(`../../../css/fonts/${path}`, import.meta.url)).toString('base64');

export const guideFonts = (): GuideFonts => ({
  sans: fontOf('geist/Geist-Variable.woff2'),
  mono: fontOf('fragment-mono/FragmentMono-latin-400.woff2'),
});

const fontFaces = ({ sans, mono }: GuideFonts) =>
  [
    ['Geist', '100 900', sans],
    ['Fragment Mono', '400', mono],
  ]
    .map(
      ([family, weight, data]) =>
        `@font-face { font-family: '${family}'; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}); }`,
    )
    .join('\n');

const draw = ({ html, faces }: { html: string; faces: string }) => {
  const between = (start: string, end: string) => {
    const from = html.indexOf(start);
    const to = html.indexOf(end, from);
    if (from < 0 || to < 0) throw new Error(`guide: no ${start} in the page`);
    return html.slice(from + start.length, to);
  };
  const helmet = between('<helmet>', '</helmet>');
  const [css, ...others] = [...helmet.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(
    ([, text]) => text,
  );
  if (css === undefined || others.length > 0) throw new Error('guide: not 1 style in the page');
  const script = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(html)?.[1];
  if (script === undefined) throw new Error('guide: no script in the page');
  const makeClass = new Function('DCLogic', 'localStorage', `${script}\nreturn Component;`);
  const Logic = class {};
  const Component = makeClass(Logic, { getItem: () => null });
  const values = new Component({}).renderVals() as Record<string, unknown>;
  const body = between('</helmet>', '</x-dc>')
    .replace(/ onClick="[^"]*"/g, '')
    .replace(/\{\{(\w+)\}\}/g, (_, name: string) => {
      const value = values[name];
      if (typeof value !== 'string') throw new Error(`guide: no text for ${name}`);
      return value;
    });
  if (body.includes('{{')) throw new Error('guide: a value of the page is not filled');
  const style = document.createElement('style');
  style.textContent = `${faces}\n${css}`;
  document.head.append(style);
  document.body.innerHTML = body;
};

export const drawReference = async (page: Page, html: string, fonts: GuideFonts) => {
  await page.setViewportSize(VIEWPORT);
  await page.setContent('<!doctype html><html lang="en"><head></head><body></body></html>');
  await page.evaluate(draw, { html: withFixedHeight(html), faces: fontFaces(fonts) });
  const height = await page.evaluate(async () => {
    await Promise.all([...document.fonts].map((font) => font.load()));
    await document.fonts.ready;
    return document.documentElement.scrollHeight;
  });
  await page.setViewportSize({ ...VIEWPORT, height });
};
