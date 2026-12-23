import { bindEach, bindOnce } from './shared/bind.ts';
import { followControl } from './shared/follow.ts';

export const keyboard = [
  { key: 'Tab', does: 'Shows the hint when the control gets the focus' },
  { key: 'Escape', does: 'Closes the hint, and the focus stays' },
];

const CONTROL =
  'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]';

let closeShown: (() => void) | undefined;

const describe = (control: HTMLElement, id: string): (() => void) => {
  const before = control.getAttribute('aria-describedby');
  control.setAttribute('aria-describedby', before ? `${before} ${id}` : id);
  return () => {
    if (before === null) control.removeAttribute('aria-describedby');
    else control.setAttribute('aria-describedby', before);
  };
};

export function bindTooltip(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const hint = root.querySelector<HTMLElement>(':scope > [role="tooltip"]');
    const control = root.querySelector<HTMLElement>(CONTROL);
    if (!hint || !control) return undefined;
    const page = root.ownerDocument;
    const undescribe = describe(control, hint.id);
    let hovered = false;
    let focused = false;
    let stopFollow: (() => void) | undefined;

    const hide = (): void => {
      hovered = false;
      focused = false;
      if (!stopFollow) return;
      stopFollow();
      stopFollow = undefined;
      closeShown = undefined;
      page.removeEventListener('keydown', onKey, true);
      hint.hidePopover();
    };

    const show = (): void => {
      if (stopFollow) return;
      closeShown?.();
      closeShown = hide;
      hint.showPopover();
      stopFollow = followControl(control, hint);
      page.addEventListener('keydown', onKey, true);
    };

    const onKey = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || event.isComposing) return;
      if (!root.isConnected) return hide();
      event.preventDefault();
      event.stopPropagation();
      hide();
    };

    const onEnter = ({ pointerType }: PointerEvent): void => {
      if (pointerType === 'touch') return;
      hovered = true;
      show();
    };

    const onLeave = (): void => {
      hovered = false;
      if (!focused) hide();
    };

    const onFocus = (): void => {
      if (!control.matches(':focus-visible')) return;
      focused = true;
      show();
    };

    const onBlur = (): void => {
      focused = false;
      if (!hovered) hide();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    control.addEventListener('focus', onFocus);
    control.addEventListener('blur', onBlur);
    return () => {
      hide();
      undescribe();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointerleave', onLeave);
      control.removeEventListener('focus', onFocus);
      control.removeEventListener('blur', onBlur);
    };
  });
}

export const bindTooltips = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-tooltip]', bindTooltip);
