const names = new Intl.Collator('en', { sensitivity: 'base' });

export const keepUnknown = (root: HTMLElement, options: readonly string[]): void => {
  const input = root.querySelector('input');
  const unknown = root.querySelector<HTMLElement>(':scope > [data-ui-unknown]');
  if (!input || !unknown) return;
  const text = input.value.trim();
  const isKnown = text === '' || options.some((option) => names.compare(option, text) === 0);
  if (input.validity.customError && isKnown) input.checkValidity();
  if (unknown.hidden) return;
  const own = root.querySelector<HTMLElement>(
    ':scope > [data-part="message"]:not([data-ui-unknown])',
  );
  if (own) own.hidden = true;
  const others = (input.getAttribute('aria-describedby') ?? '')
    .split(/\s+/)
    .filter((id) => id !== '' && id !== own?.id && id !== unknown.id);
  input.setAttribute('aria-describedby', [unknown.id, ...others].join(' '));
  input.setAttribute('aria-invalid', 'true');
};
