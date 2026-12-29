import { followControl, type FollowOptions } from './follow.ts';

export type Layer = {
  isOpen: () => boolean;
  show: () => void;
  hide: () => void;
};

type LayerSetup = FollowOptions & {
  root: HTMLElement;
  control: HTMLElement;
  layer: HTMLElement;
  anchor?: () => HTMLElement;
  isInside?: (target: Node) => boolean;
  onHide?: () => void;
};

export function controlLayer({
  root,
  control,
  layer,
  anchor = () => control,
  isInside = () => false,
  onHide,
  ...options
}: LayerSetup): Layer {
  const page = root.ownerDocument;
  let stopFollow: (() => void) | undefined;

  const onOutside = (event: Event): void => {
    const { target } = event;
    if (!(target instanceof Node) || !(root.contains(target) || isInside(target))) hide();
  };

  const onLeave = ({ relatedTarget }: FocusEvent): void => {
    if (relatedTarget instanceof Node && !root.contains(relatedTarget)) hide();
  };

  const show = (): void => {
    if (stopFollow) return;
    layer.showPopover();
    control.setAttribute('aria-expanded', 'true');
    stopFollow = followControl(anchor(), layer, options);
    page.addEventListener('pointerdown', onOutside, true);
    root.addEventListener('focusout', onLeave);
  };

  const hide = (): void => {
    if (!stopFollow) return;
    stopFollow();
    stopFollow = undefined;
    page.removeEventListener('pointerdown', onOutside, true);
    root.removeEventListener('focusout', onLeave);
    control.setAttribute('aria-expanded', 'false');
    layer.hidePopover();
    onHide?.();
  };

  return { isOpen: () => stopFollow !== undefined, show, hide };
}
