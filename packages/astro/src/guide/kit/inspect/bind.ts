import { watchLook } from '../live.ts';
import type { Look } from '../tokens.ts';
import { drawFacts, drawLayer } from './draw.ts';
import { factsOf } from './facts.ts';
import { startAt } from './look.ts';
import { pieceAt, piecesOf, type Piece } from './names.ts';

const within = <E extends HTMLElement>(root: HTMLElement, selector: string): E => {
  const found = root.querySelector<E>(selector);
  if (found === null) throw new Error(`KitInspect has no ${selector}`);
  return found;
};

export const bindInspect = (root: HTMLElement): (() => void) => {
  const part = within(root, '[data-kit-part]');
  const layer = within(root, '[data-kit-layer]');
  const facts = within(root, '[data-kit-facts]');
  const toggle = within<HTMLInputElement>(root, '[data-kit-switch] input');
  const select = within<HTMLSelectElement>(root, '[data-kit-choice] select');
  const abort = new AbortController();
  const on = { signal: abort.signal };
  let pieces: Piece[] = [];
  let current: Element | undefined;
  let look: Look | undefined;
  let frame = 0;
  let tallest = 0;
  let width = root.offsetWidth;

  const render = (): void => {
    const [first] = pieces;
    if (first !== undefined && (current === undefined || !part.contains(current)))
      current = startAt(first.element);
    root.dataset.on = String(toggle.checked);
    layer.hidden = !toggle.checked;
    if (current === undefined || look === undefined || !toggle.checked) return;
    select.value = String(pieces.findIndex(({ element }) => element === current));
    drawFacts(facts, factsOf(current, part, look), look);
    tallest = Math.max(tallest, facts.offsetHeight);
    facts.style.minBlockSize = `${String(tallest)}px`;
    drawLayer(layer, current, part);
  };
  const later = (): void => {
    if (frame !== 0) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  };
  const refresh = (): void => {
    pieces = piecesOf(part);
    const names = pieces.map(({ name }) => name);
    const listed = [...select.options].map(({ text }) => text);
    if (names.join('\n') !== listed.join('\n'))
      select.replaceChildren(...names.map((name, index) => new Option(name, String(index))));
    later();
  };
  const point = ({ target }: Event): void => {
    const found = target instanceof Element ? pieceAt(target, part) : undefined;
    if (found === undefined || found === current) return;
    current = found;
    render();
  };
  const choose = (): void => {
    current = pieces[Number(select.value)]?.element;
    render();
  };
  const openAgain = ({ target }: Event): void => {
    if (target instanceof HTMLDialogElement) target.setAttribute('open', '');
  };

  part.addEventListener('close', openAgain, { ...on, capture: true });
  part.addEventListener('pointerover', point, on);
  part.addEventListener('focusin', point, on);
  part.addEventListener('change', refresh, on);
  part.addEventListener('transitionend', later, on);
  toggle.addEventListener('change', render, on);
  select.addEventListener('change', choose, on);
  const changes = new MutationObserver(refresh);
  changes.observe(part, { attributes: true, childList: true, characterData: true, subtree: true });
  const sizes = new ResizeObserver(() => {
    if (width !== root.offsetWidth) {
      width = root.offsetWidth;
      tallest = 0;
      facts.style.minBlockSize = '';
    }
    later();
  });
  sizes.observe(part);
  void document.fonts.ready.then(later);
  refresh();
  const stopWatch = watchLook(root, (next) => {
    look = next;
    render();
  });
  return () => {
    abort.abort();
    stopWatch();
    changes.disconnect();
    sizes.disconnect();
    cancelAnimationFrame(frame);
    facts.style.minBlockSize = '';
  };
};
