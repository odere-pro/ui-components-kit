import type { Side } from '../side-columns.ts';

export type SideChange = { side: Side; open: boolean };

type Parts = {
  frame: HTMLElement;
  box: HTMLElement;
  toggle: HTMLElement;
  handle: HTMLElement;
  column: HTMLElement;
};
type Saved = { isOpen: () => boolean; setOpen: (open: boolean) => void };
type SideState = {
  applies: () => boolean;
  isOpen: () => boolean;
  setOpen: (open: boolean) => void;
  move: (open: boolean) => void;
};

export const OVERLAY_BELOW = 1266;
const OPEN = 'data-ui-right-open';
const FRAME = '[data-ui-side-controls]';

const states = new WeakMap<Element, Map<Side, SideState>>();

export function sideState(side: Side, parts: Parts, saved: Saved) {
  const { frame, box, toggle, handle, column } = parts;
  const page = frame.ownerDocument;
  let opener: HTMLElement | undefined;
  const canCover = side === 'right' && frame.hasAttribute('data-ui-right-overlay');
  const covers = (): boolean => canCover && frame.getBoundingClientRect().width < OVERLAY_BELOW;
  const isOpen = (): boolean => (covers() ? frame.hasAttribute(OPEN) : saved.isOpen());
  let last = isOpen();
  const tell = (): void => {
    const open = isOpen();
    toggle.setAttribute('aria-expanded', String(open));
    if (open === last) return;
    last = open;
    if (!open) opener = undefined;
    frame.dispatchEvent(
      new CustomEvent<SideChange>('changeSide', { bubbles: true, detail: { side, open } }),
    );
  };
  const setOpen = (open: boolean): void => {
    if (open === isOpen()) return;
    if (covers()) frame.toggleAttribute(OPEN, open);
    else saved.setOpen(open);
    tell();
  };
  const closeWithFocus = (): void => {
    const back = opener?.isConnected ? opener : toggle;
    setOpen(false);
    back.focus();
  };
  const move = (open: boolean): void => {
    const focused = page.activeElement;
    if (open === isOpen()) return;
    if (open && covers()) {
      setOpen(true);
      opener = focused instanceof HTMLElement && focused !== page.body ? focused : undefined;
      column.focus({ preventScroll: true });
    } else if (focused === handle) {
      setOpen(open);
      toggle.focus();
    } else if (open || !column.contains(focused)) setOpen(open);
    else if (staysAsRail()) {
      setOpen(false);
      if (focused?.getClientRects().length === 0) toggle.focus();
    } else closeWithFocus();
  };
  const staysAsRail = (): boolean => side === 'left' && frame.hasAttribute('data-ui-left-rail');
  const isOwn = (target: Node): boolean => column.contains(target) || box.contains(target);
  const isShown = (): boolean => covers() && isOpen();
  const isInLayer = (target: EventTarget | null): boolean => {
    const layer = target instanceof Element ? target.closest('dialog, [popover]') : null;
    return layer !== null && !layer.contains(frame);
  };
  const life = new AbortController();
  const { signal } = life;
  if (canCover) {
    page.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented || isInLayer(event.target)) return;
        if (isShown()) closeWithFocus();
      },
      { signal },
    );
    const onLeave = ({ target }: Event): void => {
      if (isShown() && target instanceof Node && !isOwn(target) && !target.contains(column))
        setOpen(false);
    };
    page.addEventListener('focusin', onLeave, { signal });
    page.addEventListener('pointerdown', onLeave, { signal });
    let wasOver = covers();
    let inside: HTMLElement | undefined;
    const onFocus = ({ target }: Event): void => {
      const isKept = target === handle || (target instanceof Node && column.contains(target));
      inside = isKept && target instanceof HTMLElement ? target : undefined;
    };
    const onBlur = ({ target }: Event): void => {
      const part = target === handle ? handle : column;
      if (part.getClientRects().length > 0) inside = undefined;
    };
    page.addEventListener('focusin', onFocus, { signal });
    column.addEventListener('focusout', onBlur, { signal });
    handle.addEventListener('focusout', onBlur, { signal });
    const sizes = new ResizeObserver(() => {
      const isOver = covers();
      if (isOver !== wasOver) {
        const kept = isOver ? inside : undefined;
        frame.toggleAttribute(OPEN, kept !== undefined && kept !== handle);
        (kept === handle ? toggle : kept)?.focus({ preventScroll: true });
      }
      wasOver = isOver;
      tell();
    });
    sizes.observe(frame);
    signal.addEventListener('abort', () => {
      sizes.disconnect();
      frame.removeAttribute(OPEN);
    });
  }
  const applies = (): boolean => getComputedStyle(box).display !== 'none';
  const own = states.get(frame) ?? new Map<Side, SideState>();
  states.set(frame, own.set(side, { applies, isOpen, setOpen, move }));
  return {
    tell,
    switchOver: (): void => setOpen(!isOpen()),
    stop: (): void => {
      life.abort();
      own.delete(side);
    },
  };
}

const stateOf = (scope: ParentNode, side: Side): SideState | undefined => {
  const frame =
    scope instanceof Element && scope.matches(FRAME) ? scope : scope.querySelector(FRAME);
  const state = frame ? states.get(frame)?.get(side) : undefined;
  return state?.applies() ? state : undefined;
};

export const isSideOpen = (scope: ParentNode, side: Side): boolean | undefined =>
  stateOf(scope, side)?.isOpen();

export function setSideOpen(scope: ParentNode, side: Side, open: boolean): boolean {
  const state = stateOf(scope, side);
  state?.move(open);
  return state !== undefined;
}
