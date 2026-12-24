import { sliderText } from '../contracts/components/Slider.ts';
import { nextFrame } from './frame.ts';
import { bindEach, bindOnce } from './shared/bind.ts';

export function bindSlider(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const control = root.querySelector<HTMLInputElement>('input[type="range"]');
    const shown = root.querySelector<HTMLElement>('[data-part="value"]');
    if (!control || !shown) return undefined;
    const page = root.ownerDocument;
    const { uiValueLabel } = root.dataset;

    const update = (): void => {
      const text = sliderText(control.value, uiValueLabel);
      shown.textContent = text;
      if (uiValueLabel !== undefined) control.setAttribute('aria-valuetext', text);
    };

    const onReset = (event: Event): void => {
      if (event.target === control.form) nextFrame(update);
    };

    control.addEventListener('input', update);
    page.addEventListener('reset', onReset);
    update();
    return () => {
      control.removeEventListener('input', update);
      page.removeEventListener('reset', onReset);
    };
  });
}

export const bindSliders = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-slider]', bindSlider);
