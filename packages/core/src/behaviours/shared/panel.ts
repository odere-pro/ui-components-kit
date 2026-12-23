import { nextFrame } from '../frame.ts';
import { firstControl, firstField } from './controls.ts';
import type { FollowOptions } from './follow.ts';
import { giveFocus, stopHeldKey } from './held-key.ts';
import { controlLayer } from './layer.ts';

export type Panel = {
  show: () => void;
  showForFocus: () => void;
  back: () => void;
  stop: () => void;
};

type PanelSetup = FollowOptions & {
  root: HTMLElement;
  trigger: HTMLElement;
  panel: HTMLElement;
};

export function bindPanel({ root, trigger, panel, ...options }: PanelSetup): Panel {
  const page = root.ownerDocument;

  const onKey = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
    if (!layer.isOpen()) return;
    if (!root.isConnected) return layer.hide();
    event.preventDefault();
    back();
  };

  const layer = controlLayer({
    root,
    control: trigger,
    layer: panel,
    onHide: () => page.removeEventListener('keydown', onKey),
    ...options,
  });

  const open = (): void => {
    panel.tabIndex = firstControl(panel) ? -1 : 0;
    layer.show();
    page.addEventListener('keydown', onKey);
  };

  const show = (): void => {
    open();
    giveFocus(firstField(panel) ?? panel);
  };

  const showForFocus = (): void => {
    if (layer.isOpen()) return;
    open();
    nextFrame(() => {
      if (!panel.contains(page.activeElement)) layer.hide();
    });
  };

  const back = (): void => {
    if (!layer.isOpen()) return;
    layer.hide();
    giveFocus(trigger);
  };

  const onTrigger = (): void => (layer.isOpen() ? back() : show());

  trigger.addEventListener('click', onTrigger);
  trigger.addEventListener('keydown', stopHeldKey);
  root.addEventListener('keydown', onKey);
  return {
    show,
    showForFocus,
    back,
    stop: () => {
      layer.hide();
      trigger.removeEventListener('click', onTrigger);
      trigger.removeEventListener('keydown', stopHeldKey);
      root.removeEventListener('keydown', onKey);
    },
  };
}
