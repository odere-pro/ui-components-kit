import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { BrowserContext, CDPSession, Frame, Page } from 'playwright';
import type { BrowserCommand } from 'vitest/node';
import { compareImages, type Difference } from './compareImages.ts';
import { HIDE_ASIDE, imageOf, RING } from './specimenImage.ts';
import { drawReference, guideFonts } from './referencePage.ts';
import type { Specimen } from '../../src/guide/specimens/specimen.ts';

export type Target = Specimen;
export type Measure = 'shipped' | 'guide-fonts';
export type Result = Pick<Target, 'id' | 'section' | 'drawnBy' | 'part'> &
  Omit<Difference, 'images'> & { measure: Measure };

const forcedStates = { hover: 'hover', pressed: 'hover:active', focus: 'focus-visible' };

const forced = async (session: CDPSession, frame: Frame, target: Target) => {
  if (target.state === undefined) return async () => {};
  const mark = 'data-guide-force';
  await frame
    .locator(target.story)
    .evaluate((element, name) => element.setAttribute(name, ''), mark);
  const { root } = await session.send('DOM.getDocument', { depth: -1, pierce: true });
  type Node = typeof root;
  const find = (node: Node): number | undefined => {
    if (node.attributes?.includes(mark)) return node.nodeId;
    for (const child of [...(node.children ?? []), node.contentDocument].filter(
      (n) => n !== undefined,
    )) {
      const id = find(child);
      if (id !== undefined) return id;
    }
    return undefined;
  };
  const nodeId = find(root);
  if (nodeId === undefined) throw new Error(`guide: ${target.id} is not in the document`);
  const states = forcedStates[target.state].split(':');
  await session.send('CSS.enable');
  await session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: states });
  return async () => {
    await session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
    await frame
      .locator(target.story)
      .evaluate((element, name) => element.removeAttribute(name), mark);
  };
};

type Pages = { guide: Page; bench: Page; expected: Map<string, Buffer> };

const pages = new WeakMap<BrowserContext, Promise<Pages>>();

const openPages = async (context: BrowserContext, guidePath: string) => {
  const [guide, bench] = [await context.newPage(), await context.newPage()];
  await drawReference(guide, readFileSync(guidePath, 'utf8'), guideFonts());
  await guide.addStyleTag({ content: HIDE_ASIDE });
  return { guide, bench, expected: new Map<string, Buffer>() };
};

const pagesOf = (context: BrowserContext, guidePath: string) => {
  const open = pages.get(context) ?? openPages(context, guidePath);
  pages.set(context, open);
  return open;
};

export const compareGuide =
  (guidePath: string, out: string): BrowserCommand<[Measure, Target[]]> =>
  async ({ page, context, frame }, measure, targets) => {
    const { guide, bench, expected } = await pagesOf(context, guidePath);
    await page.bringToFront();
    const story = await frame();
    const hiding = await story.addStyleTag({ content: HIDE_ASIDE });
    const session = await context.newCDPSession(page);
    const folder = join(out, measure);
    mkdirSync(folder, { recursive: true });
    try {
      for (const target of targets) {
        const margin = target.state === 'focus' ? RING : (target.outside ?? 0);
        const drawn =
          expected.get(target.id) ?? (await imageOf(guide.locator(target.guide), margin));
        expected.set(target.id, drawn);
        const free = await forced(session, story, target);
        const actual = await imageOf(story.locator(target.story), margin).finally(free);
        const { images, ...difference } = await compareImages(bench, drawn, actual);
        const { id, section, drawnBy, part } = target;
        const result: Result = { id, section, drawnBy, part, measure, ...difference };
        writeFileSync(join(folder, `${id}.json`), JSON.stringify(result));
        if (images !== undefined)
          writeFileSync(join(folder, `${id}.png`), Buffer.from(images, 'base64'));
      }
    } finally {
      await hiding.evaluate((style) => {
        (style as Element).remove();
      });
      await session.detach();
    }
  };
