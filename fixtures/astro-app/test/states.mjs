import { newPixels, rgbOf } from './pixels.mjs';
import { browserName } from './site.mjs';

const TAB = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';

export const addStateTools = (page) =>
  page.evaluate(() => {
    const CONTROL = 'a[href], button, input, select, textarea, summary, [tabindex]';
    const OFF = ':disabled, [aria-disabled="true"]';
    const NO_FOCUS = '[role="listbox"], [role="option"], [aria-hidden="true"][tabindex="-1"]';
    const IN_STEPS = 'input:is([type="date"], [type="time"], [type="datetime-local"])';
    const MOST_STEPS = 9;
    const LOOK =
      /^(?:class|role|type|tabindex|data-(?!ui-aura|astro).*|aria-(?:current|pressed|expanded|invalid|disabled))$/;
    const samples = [...document.querySelectorAll('[data-sample]')];
    const all = (root) => [root, ...root.querySelectorAll('*')];
    const sampleOf = (element) => element.closest('[data-sample]');
    const shown = (element) => element.checkVisibility() && element.getClientRects().length > 0;
    const lookOf = (element) =>
      [...element.attributes]
        .filter(({ name }) => LOOK.test(name))
        .map(({ name, value }) => `${name}=${value.replace(/\d+/g, '')}`)
        .sort()
        .join(' ');
    const kindOf = (element) =>
      [sampleOf(element), element].map(lookOf).concat(element.localName, element.checked).join('|');
    const textOf = (element) =>
      `${sampleOf(element).dataset.sample}: ${element.outerHTML.slice(0, 120)}`;

    let events = 0;
    const count = () => (events += 1);
    const send = EventTarget.prototype.dispatchEvent;
    EventTarget.prototype.dispatchEvent = function (event) {
      count();
      return send.call(this, event);
    };
    for (const type of ['input', 'change', 'submit', 'toggle'])
      document.addEventListener(type, count, true);
    document.body.style.padding = '24px';

    const controls = [];
    const stops = new Set();
    let last = null;
    let steps = 0;
    window.controlsIn = (scope, wanted) => {
      const kinds = new Set();
      return [...document.querySelectorAll(scope)]
        .flatMap(all)
        .filter((element) => element.matches(wanted === 'off' ? OFF : CONTROL))
        .filter((element) => shown(element) && !element.matches(NO_FOCUS))
        .filter((element) => wanted === 'off' || !element.matches(':disabled'))
        .filter((element) => {
          const kind = kindOf(element);
          return !kinds.has(kind) && kinds.add(kind);
        })
        .map((element) => ({
          at: controls.push(element) - 1,
          name: sampleOf(element).dataset.sample,
          text: textOf(element),
        }));
    };
    window.controlAt = (at) => controls[at];
    window.addStop = () => {
      const element = document.activeElement;
      if (element === null || element === document.body) return false;
      if (!stops.has(element)) {
        steps = 1;
        last = element;
        return stops.add(element) !== undefined;
      }
      steps += 1;
      return element === last && element.matches(IN_STEPS) && steps <= MOST_STEPS;
    };
    window.missedStops = () => {
      const groups = new Set(
        [...stops].filter(({ type }) => type === 'radio').map(({ name }) => name),
      );
      return samples
        .flatMap(all)
        .filter((element) => element.matches(`:is(${CONTROL}):not(:disabled, [tabindex="-1"])`))
        .filter((element) => shown(element) && !stops.has(element))
        .filter((element) => element.type !== 'radio' || !groups.has(element.name))
        .map(textOf);
    };
    window.stopsOff = () =>
      [...stops].filter((element) => element.matches(':disabled')).map(textOf);
    window.stateOf = (at) => {
      const root = sampleOf(controls[at]);
      const values = [...root.querySelectorAll('input, select, textarea')].map(
        ({ value, checked }) => [value, checked],
      );
      return JSON.stringify([root.outerHTML, values, events, location.href]);
    };
    window.boxesOf = (at) =>
      all(sampleOf(controls[at]))
        .filter((element) => !element.closest('[popover]'))
        .map((element) => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return `${element.localName} ${[x, y, width, height].join(' ')}`;
        });
    window.focusOnly = (at) => {
      const element = controls[at];
      for (const sample of samples)
        sample.style.display = sample === sampleOf(element) ? '' : 'none';
      element.focus();
      if (document.activeElement !== element) return null;
      element.scrollIntoView({ block: 'center', inline: 'center' });
      const { left, top, right, bottom } = element.getBoundingClientRect();
      const [x, y] = [left, top].map((edge) => Math.max(0, Math.floor(edge) - 90));
      return {
        x,
        y,
        width: Math.min(innerWidth, Math.ceil(right) + 90) - x,
        height: Math.min(innerHeight, Math.ceil(bottom) + 90) - y,
      };
    };
    window.showAll = () => {
      for (const sample of samples) sample.style.display = '';
    };
    window.focusColour = () => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--ui-color-focus)';
      document.body.append(probe);
      const { color } = getComputedStyle(probe);
      probe.remove();
      const { outlineStyle, outlineColor } = getComputedStyle(document.activeElement);
      return outlineStyle === 'solid' ? outlineColor : color;
    };

    const layers = samples.flatMap(all).filter((element) => element.matches('[popover], dialog'));
    window.layerCount = layers.length;
    window.openLayer = (at) => {
      for (const layer of document.querySelectorAll('[data-open-layer]')) {
        delete layer.dataset.openLayer;
        sampleOf(layer).style.visibility = layer.style.visibility = '';
        if (layer.matches('dialog')) layer.close();
        else layer.hidePopover();
      }
      const layer = layers[at];
      layer.dataset.openLayer = '';
      layer.style.margin = '24px';
      sampleOf(layer).style.visibility = 'hidden';
      layer.style.visibility = 'visible';
      if (layer.matches('dialog')) return layer.showModal();
      layer.setAttribute('popover', 'manual');
      return layer.showPopover();
    };
  });

export const tabThrough = async (page) => {
  do await page.keyboard.press(TAB);
  while (await page.evaluate(() => window.addStop()));
};

export const eachControl = async (page, wanted, run) => {
  const visit = async (scope) => {
    const found = await page.evaluate(
      ([place, kind]) => window.controlsIn(place, kind),
      [scope, wanted],
    );
    for (const control of found) await run(control);
    await page.evaluate(() => window.showAll());
    return found.map(({ name }) => name);
  };
  const names = await visit('[data-sample]');
  const layers = await page.evaluate(() => window.layerCount);
  for (let at = 0; at < layers; at += 1) {
    await page.evaluate((index) => window.openLayer(index), at);
    names.push(...(await visit('[data-open-layer]')));
  }
  return new Set(names);
};

const shot = async (page, clip) =>
  (await page.screenshot({ clip, animations: 'disabled' })).toString('base64');

export const ringOf = async (page, at) => {
  const clip = await page.evaluate((index) => window.focusOnly(index), at);
  if (clip === null) return { thickness: 0, contrast: 0 };
  const focused = await shot(page, clip);
  const colour = rgbOf(await page.evaluate(() => window.focusColour()));
  const noRing = await page.addStyleTag({ content: '* { outline-color: transparent !important }' });
  const ground = await shot(page, clip);
  await noRing.evaluate((style) => style.remove());
  await page.evaluate(() => document.activeElement.blur());
  return newPixels(page, await shot(page, clip), focused, ground, colour);
};
