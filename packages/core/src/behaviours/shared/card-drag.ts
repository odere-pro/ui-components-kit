const SLACK = 3;

type Line = { axis: 'inline' | 'block'; left: number; top: number; length: number };
type Spot = { index: number; line: Line };

export type DragParts = {
  root: HTMLElement;
  grid: HTMLElement;
  place: HTMLElement;
  cells: () => HTMLElement[];
  drop: (cell: HTMLElement, to: number) => void;
};

const isIn = ({ left, right, top, bottom }: DOMRect, x: number, y: number): boolean =>
  x >= left && x <= right && y >= top && y <= bottom;

const distance = ({ left, right, top, bottom }: DOMRect, x: number, y: number): number =>
  Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));

const clamp = (value: number, least: number, most: number): number =>
  Math.min(Math.max(value, least), most);

function spotAt(parts: DragParts, x: number, y: number): Spot | undefined {
  const area = parts.grid.getBoundingClientRect();
  if (!isIn(area, x, y)) return undefined;
  const boxes = parts.cells().map((cell) => cell.getBoundingClientRect());
  const far = boxes.map((box) => distance(box, x, y));
  const at = far.indexOf(Math.min(...far));
  const box = boxes[at];
  if (box === undefined) return undefined;
  const style = getComputedStyle(parts.grid);
  const half = (Number.parseFloat(style.columnGap) || 0) / 2;
  const outer = parts.root.getBoundingClientRect();
  if (box.width >= area.width - 1) {
    const before = y < box.top + box.height / 2;
    const top = clamp(before ? box.top - half : box.bottom + half, outer.top, outer.bottom - 1);
    const line = { left: box.left - outer.left, top: top - outer.top, length: box.width };
    return { index: before ? at : at + 1, line: { axis: 'block', ...line } };
  }
  const atLeft = x < box.left + box.width / 2;
  const before = atLeft === (style.direction !== 'rtl');
  const left = clamp(atLeft ? box.left - half : box.right + half, outer.left, outer.right - 1);
  const line = { left: left - outer.left, top: box.top - outer.top, length: box.height };
  return { index: before ? at : at + 1, line: { axis: 'inline', ...line } };
}

function showPlace(place: HTMLElement, line: Line | undefined): void {
  place.hidden = line === undefined;
  if (line === undefined) return;
  place.dataset.axis = line.axis;
  place.style.left = `${String(line.left)}px`;
  place.style.top = `${String(line.top)}px`;
  place.style.inlineSize = line.axis === 'block' ? `${String(line.length)}px` : '';
  place.style.blockSize = line.axis === 'inline' ? `${String(line.length)}px` : '';
}

export function cardDrag(parts: DragParts) {
  let life: AbortController | undefined;
  let dragged = false;

  const start = (event: PointerEvent, cell: HTMLElement): void => {
    dragged = false;
    if (event.button !== 0) return;
    life?.abort();
    life = new AbortController();
    const { signal } = life;
    const stop = life;
    const page = parts.root.ownerDocument;
    let to: number | undefined;

    const show = ({ clientX, clientY }: PointerEvent): void => {
      const from = parts.cells().indexOf(cell);
      const spot = from < 0 ? undefined : spotAt(parts, clientX, clientY);
      to = spot && (spot.index > from ? spot.index - 1 : spot.index);
      if (to === from) to = undefined;
      showPlace(parts.place, to === undefined ? undefined : spot?.line);
    };
    const onMove = (move: PointerEvent): void => {
      if (move.pointerId !== event.pointerId) return;
      const moved = Math.hypot(move.clientX - event.clientX, move.clientY - event.clientY);
      if (!dragged && moved <= SLACK) return;
      dragged = true;
      cell.dataset.drag = '';
      show(move);
    };
    const onUp = (up: PointerEvent): void => {
      if (up.pointerId !== event.pointerId) return;
      const place = to;
      stop.abort();
      if (place !== undefined) parts.drop(cell, place);
    };
    const onCancel = (cancel: PointerEvent): void => {
      if (cancel.pointerId === event.pointerId) stop.abort();
    };
    const onKey = (key: KeyboardEvent): void => {
      if (key.key !== 'Escape' || !dragged) return;
      key.preventDefault();
      key.stopPropagation();
      stop.abort();
    };
    signal.addEventListener('abort', () => {
      delete cell.dataset.drag;
      showPlace(parts.place, undefined);
    });
    page.addEventListener('pointermove', onMove, { signal });
    page.addEventListener('pointerup', onUp, { signal });
    page.addEventListener('pointercancel', onCancel, { signal });
    page.addEventListener('keydown', onKey, { signal, capture: true });
  };

  return {
    start,
    endsWith: (click: MouseEvent): boolean => dragged && click.detail > 0,
    stop: (): void => life?.abort(),
  };
}
