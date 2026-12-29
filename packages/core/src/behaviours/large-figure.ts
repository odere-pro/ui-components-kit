import { closeDialog, openDialog } from './dialog.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';

export type DrawLarge = (large: boolean) => void;

const moveBetween =
  (place: HTMLElement, view: HTMLElement): DrawLarge =>
  (large) => {
    const [from, to] = large ? [place, view] : [view, place];
    to.append(...from.childNodes);
  };

const isNextTo = (layer: HTMLElement, { target, clientX, clientY }: MouseEvent): boolean => {
  const { left, right, top, bottom } = layer.getBoundingClientRect();
  const isIn = clientX >= left && clientX <= right && clientY >= top && clientY <= bottom;
  return target === layer && !isIn;
};

export function bindLargeFigure(root: HTMLElement, given?: DrawLarge): () => void {
  return bindOnce(root, () => {
    const trigger = root.querySelector<HTMLElement>(':scope > [data-part="open"]');
    const layer = root.querySelector<HTMLDialogElement>(':scope > [data-part="window"]');
    const place = root.querySelector<HTMLElement>(':scope > [data-part="place"]');
    const view = layer?.querySelector<HTMLElement>(':scope > [data-part="view"]');
    const dismiss = layer?.querySelector<HTMLElement>(':scope > button[data-value="dismiss"]');
    if (!trigger || !layer || !place || !view || !dismiss) return undefined;
    const draw = given ?? moveBetween(place, view);
    const life = new AbortController();
    const { signal } = life;
    let isLarge = false;
    let outside = false;

    const open = (): void => {
      if (isLarge) return;
      const { height } = place.getBoundingClientRect();
      openDialog(layer, trigger);
      if (!layer.open) return;
      isLarge = true;
      place.style.blockSize = `${String(height)}px`;
      draw(true);
    };

    const putBack = (): void => {
      if (!isLarge) return;
      isLarge = false;
      draw(false);
      place.removeAttribute('style');
    };

    const close = (): void => {
      putBack();
      closeDialog(layer);
    };

    const onCancel = (event: Event): void => {
      if (event.target !== layer) return;
      event.preventDefault();
      close();
    };

    root.ownerDocument.defaultView?.addEventListener('beforeprint', close, { signal });
    trigger.addEventListener('click', open, { signal });
    dismiss.addEventListener('click', close, { signal });
    dismiss.addEventListener('keydown', stopHeldKey, { signal });
    layer.addEventListener('cancel', onCancel, { signal });
    layer.addEventListener('close', () => !layer.open && putBack(), { signal });
    layer.addEventListener('pointerdown', (event) => (outside = isNextTo(layer, event)), {
      signal,
    });
    layer.addEventListener('click', (event) => outside && isNextTo(layer, event) && close(), {
      signal,
    });
    trigger.hidden = false;
    return () => {
      close();
      life.abort();
      trigger.hidden = true;
    };
  });
}

export const bindLargeFigures = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-figure]', (root) => bindLargeFigure(root));
