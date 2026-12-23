const WORK_MS = 2500;

const one = <T extends HTMLElement>(scope: ParentNode, selector: string): T => {
  const found = scope.querySelector<T>(selector);
  if (found === null) throw new Error(`AgentField: no ${selector}`);
  return found;
};

export const bindAgentField = (root: HTMLElement, wait = WORK_MS): (() => void) => {
  const button = one<HTMLButtonElement>(root, 'button[data-value="fill"]');
  const control = one<HTMLInputElement>(root, 'input');
  const aura = one(root, '.ui-agent-aura');
  let timer: number | undefined;

  const show = (state: 'empty' | 'working' | 'done'): void => {
    aura.toggleAttribute('data-working', state === 'working');
    for (const part of root.querySelectorAll<HTMLElement>('[data-fill]'))
      part.hidden = part.dataset.fill !== state;
  };
  const fill = (): void => {
    timer = undefined;
    control.value = root.dataset.value ?? '';
    show('done');
  };
  const onClick = (event: Event): void => {
    if (!button.contains(event.target as Node) || timer !== undefined) return;
    show('working');
    timer = window.setTimeout(fill, wait);
  };
  const onInput = (): void => {
    window.clearTimeout(timer);
    timer = undefined;
    show('empty');
  };
  root.addEventListener('click', onClick);
  control.addEventListener('input', onInput);
  button.hidden = false;
  return () => {
    window.clearTimeout(timer);
    root.removeEventListener('click', onClick);
    control.removeEventListener('input', onInput);
  };
};
