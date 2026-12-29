import type { Look } from '../tokens.ts';
import {
  boxOf,
  gapsIn,
  isShown,
  itemsOf,
  nextTo,
  paddingsOf,
  sides,
  type Box,
  type Item,
} from './boxes.ts';
import type { Fact, Value } from './facts.ts';
import { looksOf } from './look.ts';
import { LABEL_HEIGHT, labelsOf, type Label } from './labels.ts';

const shape = (name: string, from: Box, box: Box, text = ''): HTMLElement => {
  const node = document.createElement('span');
  node.dataset.kitShape = name;
  node.textContent = text;
  node.style.left = `${String(box.left - from.left)}px`;
  node.style.top = `${String(box.top - from.top)}px`;
  node.style.width = `${String(box.right - box.left)}px`;
  node.style.height = `${String(box.bottom - box.top)}px`;
  return node;
};

const linesOf = (labels: readonly Label[], from: Box): DocumentFragment => {
  const lines = labels.flatMap(({ line }) => {
    if (line === undefined) return [];
    const [x1, x2] = [line.from.x - from.left, line.to.x - from.left].map(String);
    const [y1, y2] = [line.from.y - from.top, line.to.y - from.top].map(String);
    return [`<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}"></line>`];
  });
  const template = document.createElement('template');
  template.innerHTML = `<svg width="100%" height="100%">${lines.join('')}</svg>`;
  return template.content;
};

const seenBoxes = ({ box, element }: Item): Box[] => {
  if (element === undefined || looksOf(element).some((each) => each.element === element))
    return [box];
  const inner = itemsOf(element).map((item) => item.box);
  return inner.length === 0 ? [box] : inner;
};

const around = (root: Element): Box => {
  const boxes = [...root.children]
    .filter(isShown)
    .flatMap((element) => seenBoxes({ element, box: boxOf(element) }));
  if (boxes.length === 0) return boxOf(root);
  const own = boxOf(root);
  return {
    left: Math.max(own.left, Math.min(...boxes.map(({ left }) => left))),
    top: Math.min(...boxes.map(({ top }) => top)),
    right: Math.min(own.right, Math.max(...boxes.map(({ right }) => right))),
    bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
  };
};

export const drawLayer = (layer: HTMLElement, element: Element, root: Element): void => {
  const from = boxOf(layer);
  const next = sides.flatMap((side) => nextTo(element, root, side) ?? []);
  const bands = [...paddingsOf(element), ...gapsIn(element), ...next];
  const labels = labelsOf(bands, around(root));
  layer.replaceChildren(
    ...bands.map(({ of, box }) => shape(of, from, box)),
    shape('edge', from, boxOf(element)),
    linesOf(labels, from),
    ...labels.map(({ text, left, top, width, line }) =>
      shape(
        line === undefined ? 'number' : 'number-outside',
        from,
        { left, top, right: left + width, bottom: top + LABEL_HEIGHT },
        text,
      ),
    ),
  );
};

const detailOf = ({ text, token, colour }: Value): HTMLElement => {
  const detail = document.createElement('dd');
  if (colour !== undefined) {
    const swatch = document.createElement('i');
    swatch.style.setProperty('--kit-fill', colour);
    detail.append(swatch);
  }
  detail.append(text);
  if (token !== undefined) {
    const code = document.createElement('code');
    code.textContent = token;
    detail.append(' ', code);
  }
  return detail;
};

export const drawFacts = (list: HTMLElement, facts: readonly Fact[], look: Look): void => {
  list.dataset.look = look.name;
  list.replaceChildren(
    ...facts.map(({ term, mark, values }) => {
      const row = document.createElement('div');
      const name = document.createElement('dt');
      name.textContent = term;
      if (mark !== undefined) name.dataset.mark = mark;
      row.append(name, ...values.map(detailOf));
      return row;
    }),
  );
};
