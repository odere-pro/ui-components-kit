import type { InlineNode } from './types.ts';

export const SHORT_ID_LIMIT = 24;

const RUN = /[^\s()[\]{}<>"'“”‘’«»,;!?…–—|]+/gu;
const ID = /^[A-Z][A-Z0-9]*(?:-[A-Z]*\d+)+$/;
const FILE = /^[\p{L}\p{N}_.][\p{L}\p{N}_.-]*\.[a-z]{2,5}$/u;

const isShortId = (word: string): boolean =>
  word.includes('-') && word.length <= SHORT_ID_LIMIT && (ID.test(word) || FILE.test(word));

export function splitShortIds(value: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let from = 0;
  for (const { 0: run, index } of value.matchAll(RUN)) {
    const word = /[.:]$/.test(run) ? run.slice(0, -1) : run;
    if (!isShortId(word)) continue;
    if (index > from) nodes.push({ type: 'text', text: value.slice(from, index) });
    nodes.push({ type: 'text', text: word, unbroken: true });
    from = index + word.length;
  }
  return from < value.length ? [...nodes, { type: 'text', text: value.slice(from) }] : nodes;
}
