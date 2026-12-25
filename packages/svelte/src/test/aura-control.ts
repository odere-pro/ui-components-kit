import { aura, compose } from '@odere-pro/ui-components-kit-core';

const CONTROLS = ['[data-part="control"]', 'textarea', 'input', 'select', 'button'];
const NO_WORDS = 'No agent works';
type Name = 'working' | 'focus' | 'disabled';

export const controlIn = (place: HTMLElement): HTMLElement => {
  const found = CONTROLS.map((one) => place.querySelector<HTMLElement>(one)).find(
    (one) => one !== null,
  );
  if (!found) throw new Error('The aura is around no control');
  return found;
};

export const bindAuraControl = (page: HTMLElement): (() => void) => {
  if (page.dataset.uiBound !== undefined) return () => undefined;
  page.dataset.uiBound = '';
  const ended = new AbortController();
  const { signal } = ended;
  const words = page.querySelector<HTMLElement>('[data-words]');
  const text = page.dataset.state ?? '';
  const is = { working: true, focus: false, disabled: false };
  const place = (name: string) => page.querySelector<HTMLElement>(`[data-place="${name}"]`);
  const switches = page.querySelector<HTMLElement>('[data-switches]');
  const buttonOf = (name: Name) =>
    page.querySelector<HTMLButtonElement>(`[data-switches] button[data-value="${name}"]`);
  const show = (): void => {
    for (const name of ['working', 'focus', 'disabled'] as const)
      buttonOf(name)?.setAttribute('aria-pressed', String(is[name]));
    place('enabled')?.toggleAttribute('hidden', is.disabled);
    place('disabled')?.toggleAttribute('hidden', !is.disabled);
    for (const root of page.querySelectorAll<HTMLElement>('.ui-agent-aura'))
      aura.setWorking(root, is.working ? text : undefined);
    for (const root of page.querySelectorAll<HTMLElement>('.ui-composer'))
      compose.setWorking(root, is.working ? text : undefined);
    if (words) words.textContent = is.working ? text : NO_WORDS;
  };
  const press = (name: Name): void => {
    is[name] = !is[name];
    if (name === 'focus' && is.focus) is.disabled = false;
    if (name === 'disabled' && is.disabled) is.focus = false;
    show();
    const enabled = place('enabled');
    if (!enabled) return;
    if (is.focus) controlIn(enabled).focus({ focusVisible: true } as FocusOptions);
    else controlIn(enabled).blur();
  };
  for (const name of ['working', 'focus', 'disabled'] as const)
    buttonOf(name)?.addEventListener('click', () => press(name), { signal });
  switches?.addEventListener('mousedown', (event) => event.preventDefault(), { signal });
  place('enabled')?.addEventListener(
    'focusin',
    () => {
      is.focus = true;
      show();
    },
    { signal },
  );
  place('enabled')?.addEventListener(
    'focusout',
    ({ relatedTarget }) => {
      if (!document.hasFocus()) return;
      if (relatedTarget instanceof Node && switches?.contains(relatedTarget)) return;
      is.focus = false;
      show();
    },
    { signal },
  );
  const stopAuras = aura.bindAgentAuras(page);
  show();
  return () => {
    ended.abort();
    stopAuras();
    delete page.dataset.uiBound;
  };
};
