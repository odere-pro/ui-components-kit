import { afterEach, describe, expect, it } from 'vitest';
import { bindSlider, bindSliders } from './slider.ts';

const setup = (label = ' data-ui-value-label="{value}% of the orders"') => {
  document.body.innerHTML = `<form><div data-ui-slider${label}>
    <output data-part="value">25% of the orders</output>
    <input type="range" min="0" max="100" value="25" /></div></form>`;
  const root = document.querySelector('[data-ui-slider]') as HTMLElement;
  const control = root.querySelector('input') as HTMLInputElement;
  return {
    root,
    control,
    form: document.querySelector('form') as HTMLFormElement,
    shown: () => root.querySelector('output')?.textContent,
    move: (value: string) => {
      control.value = value;
      control.dispatchEvent(new Event('input', { bubbles: true }));
    },
  };
};

const frame = () => new Promise((done) => requestAnimationFrame(done));

let stop = () => undefined as void;
afterEach(() => {
  stop();
  stop = () => undefined;
  document.body.replaceChildren();
});

describe('Slider: the text of the value follows the thumb', () => {
  it('writes the value for the eye and for a screen reader', () => {
    const { control, shown, move } = setup();
    stop = bindSliders(document);
    move('40');
    expect(shown()).toBe('40% of the orders');
    expect(control.getAttribute('aria-valuetext')).toBe('40% of the orders');
  });

  it('writes the number alone with no text, and leaves the number to the browser', () => {
    const { control, shown, move } = setup('');
    stop = bindSliders(document);
    move('40');
    expect(shown()).toBe('40');
    expect(control.hasAttribute('aria-valuetext')).toBe(false);
  });

  it('writes the value that the browser kept from the visit before', () => {
    const { control, shown } = setup();
    control.value = '70';
    stop = bindSliders(document);
    expect(shown()).toBe('70% of the orders');
  });

  it('follows a reset of its own form, and no other form', async () => {
    const { control, form, shown, move } = setup();
    stop = bindSliders(document);
    move('40');
    form.reset();
    await frame();
    expect(shown()).toBe('25% of the orders');
    control.value = '60';
    document.body.append(document.createElement('form'));
    document.querySelectorAll('form')[1]?.dispatchEvent(new Event('reset', { bubbles: true }));
    await frame();
    expect(shown()).toBe('25% of the orders');
  });

  it('stops after the cleanup', async () => {
    const { root, form, shown, move } = setup();
    bindSlider(root)();
    move('40');
    form.dispatchEvent(new Event('reset', { bubbles: true }));
    await frame();
    expect(shown()).toBe('25% of the orders');
  });

  it('binds nothing with no control', () => {
    const { root, control } = setup();
    control.remove();
    stop = bindSliders(document);
    expect(root.dataset.uiBound).toBeUndefined();
  });
});
