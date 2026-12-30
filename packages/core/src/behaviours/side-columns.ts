import { bindEach, bindOnce } from './shared/bind.ts';
import { onPageReturn, type PageEvents } from './shared/page-return.ts';
import { sideState } from './shared/side-state.ts';
import { browserStorage, readStored, writeStored, type Store } from './shared/storage.ts';

export type Side = 'left' | 'right';

export { isSideOpen, setSideOpen, type SideChange } from './shared/side-state.ts';

export type SideEnv = { root: HTMLElement; storage: Store | undefined; page?: PageEvents };

export const sides = ['left', 'right'] as const satisfies readonly Side[];

export const sideStart: Readonly<Record<Side, number>> = { left: 50, right: 65 };

export const keyboard = [
  { key: 'Left arrow, Right arrow', does: 'Moves the edge of the focused column by 1 step' },
  { key: 'Home', does: 'Gives the column its least width' },
  { key: 'End', does: 'Gives the column its largest width' },
  { key: 'Enter, Space', does: 'Collapses or opens the column of the focused button' },
];

export const widthKey = (side: Side): string => `odere-pro-${side}-width`;
export const collapsedKey = (side: Side): string => `odere-pro-${side}-collapsed`;

export const handleAttributes = (
  side: Side,
  label: string | undefined,
  column: string | undefined,
) =>
  ({
    role: 'separator',
    tabindex: 0,
    'data-part': `${side}-handle`,
    'aria-label': label,
    'aria-controls': column,
    'aria-orientation': 'vertical',
    'aria-valuemin': 0,
    'aria-valuemax': 100,
    'aria-valuenow': sideStart[side],
    hidden: true,
  }) as const;

const shareName = (side: Side): string => `--ui-side-now-${side}`;
const collapsedName = (side: Side): string => `data-${side}-collapsed`;

const STEP = 5;
const STOPS = [0, 50, 100];
const SLACK = 3;
const WIDTH = /^(\d{1,2}|100)$/;

export const prePaint = `(function(){var r=document.documentElement;function g(k){try{return localStorage.getItem('odere-pro-'+k)}catch(e){return null}}['left','right'].forEach(function(s){var w=g(s+'-width');if(${String(WIDTH)}.test(w))r.style.setProperty('--ui-side-now-'+s,w/100);if(g(s+'-collapsed')==='true')r.setAttribute('data-'+s+'-collapsed','')})})()`;

const setShare = (root: HTMLElement, side: Side, value: number): void =>
  root.style.setProperty(shareName(side), String(value / 100));

const shareOf = (root: HTMLElement, side: Side): number =>
  Math.round(Number(getComputedStyle(root).getPropertyValue(shareName(side))) * 100);

export function restoreSides({ root, storage }: SideEnv): void {
  for (const side of sides) {
    const width = readStored(storage, widthKey(side));
    if (width !== null && WIDTH.test(width)) setShare(root, side, Number(width));
    const collapsed = readStored(storage, collapsedKey(side));
    if (collapsed) root.toggleAttribute(collapsedName(side), collapsed === 'true');
  }
}

const clamp = (value: number): number => Math.min(100, Math.max(0, Math.round(value)));

const nextStop = (value: number): number => STOPS.find((stop) => stop > value) ?? 0;

function keyValue(event: KeyboardEvent, value: number, wider: 1 | -1): number | undefined {
  if (event.altKey || event.ctrlKey || event.metaKey) return undefined;
  if (event.key === 'ArrowRight') return clamp(value + STEP * wider);
  if (event.key === 'ArrowLeft') return clamp(value - STEP * wider);
  if (event.key === 'Home') return 0;
  return event.key === 'End' ? 100 : undefined;
}

type SideParts = {
  box: HTMLElement;
  toggle: HTMLElement;
  handle: HTMLElement;
  column: HTMLElement;
};

function partsOf(frame: HTMLElement, side: Side): SideParts | undefined {
  const find = (selector: string) => frame.querySelector<HTMLElement>(`:scope > ${selector}`);
  const box = find(`[data-part="${side}-toggle"]`);
  const toggle = box?.querySelector<HTMLElement>('button');
  const handle = find(`[data-part="${side}-handle"]`);
  const column = find(`[data-slot="${side}"]`);
  return box && toggle && handle && column ? { box, toggle, handle, column } : undefined;
}

function bindSide(
  frame: HTMLElement,
  side: Side,
  parts: SideParts,
  { root, storage }: SideEnv,
): () => void {
  const { box, toggle, handle, column } = parts;
  const life = new AbortController();
  let drag: AbortController | undefined;
  const isOpen = (): boolean => !root.hasAttribute(collapsedName(side));
  const setOpen = (open: boolean): void => {
    root.toggleAttribute(collapsedName(side), !open);
    writeStored(storage, collapsedKey(side), String(!open));
  };
  const state = sideState(side, { frame, ...parts }, { isOpen, setOpen });

  const paint = (): void => {
    handle.setAttribute('aria-valuenow', String(shareOf(root, side)));
    state.tell();
  };
  const show = (value: number): void => {
    setShare(root, side, value);
    paint();
  };
  const keep = (value: number): void => {
    show(value);
    writeStored(storage, widthKey(side), String(value));
  };
  const wider = (): 1 | -1 =>
    (side === 'left') === (getComputedStyle(handle).direction !== 'rtl') ? 1 : -1;
  const pixelsAt = (value: number): number => {
    setShare(root, side, value);
    return column.getBoundingClientRect().width;
  };

  const forgetPress = (): void => handle.removeAttribute('data-pointer');

  const onKey = (event: KeyboardEvent): void => {
    forgetPress();
    const value = keyValue(event, shareOf(root, side), wider());
    if (value === undefined) return;
    event.preventDefault();
    keep(value);
  };

  const onDown = (event: PointerEvent): void => {
    if (event.button !== 0) return;
    event.preventDefault();
    handle.setAttribute('data-pointer', '');
    handle.focus();
    handle.setPointerCapture(event.pointerId);
    drag?.abort();
    drag = new AbortController();
    const { signal } = drag;
    const stop = drag;
    const start = shareOf(root, side);
    const least = pixelsAt(0);
    const range = pixelsAt(100) - least;
    show(start);
    let dragged = false;
    const onMove = ({ clientX }: PointerEvent): void => {
      const moved = clientX - event.clientX;
      dragged ||= Math.abs(moved) > SLACK;
      if (dragged && range > 0) show(clamp(start + (wider() * moved * 100) / range));
    };
    const onUp = (): void => {
      stop.abort();
      keep(dragged ? shareOf(root, side) : nextStop(start));
    };
    const onCancel = (): void => {
      stop.abort();
      show(start);
    };
    handle.addEventListener('pointermove', onMove, { signal });
    handle.addEventListener('pointerup', onUp, { signal });
    handle.addEventListener('pointercancel', onCancel, { signal });
  };

  const { signal } = life;
  toggle.addEventListener('click', state.switchOver, { signal });
  handle.addEventListener('keydown', onKey, { signal });
  handle.addEventListener('pointerdown', onDown, { signal });
  handle.addEventListener('blur', forgetPress, { signal });
  const pageState = new MutationObserver(paint);
  pageState.observe(root, {
    attributes: true,
    attributeFilter: ['style', collapsedName(side)],
  });
  paint();
  box.hidden = false;
  handle.hidden = false;
  return () => {
    life.abort();
    drag?.abort();
    state.stop();
    pageState.disconnect();
    forgetPress();
    box.hidden = true;
    handle.hidden = true;
  };
}

export function bindFrame(frame: HTMLElement, env: SideEnv): () => void {
  return bindOnce(frame, () => {
    const stops = sides.flatMap((side) => {
      const parts = partsOf(frame, side);
      return parts ? [bindSide(frame, side, parts, env)] : [];
    });
    if (stops.length === 0) return undefined;
    stops.push(onPageReturn(env.page, () => restoreSides(env)));
    return () => stops.forEach((stop) => stop());
  });
}

export const bindFrames = (scope: ParentNode, env: SideEnv): (() => void) =>
  bindEach(scope, '[data-ui-side-controls]', (frame) => bindFrame(frame, env));

export const browserEnv = (win: Window): SideEnv => ({
  root: win.document.documentElement,
  storage: browserStorage(win),
  page: win,
});
