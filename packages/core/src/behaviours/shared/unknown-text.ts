export type UnknownText = {
  show: (on: boolean) => void;
  text: () => string;
};

export function unknownText(root: HTMLElement, input: HTMLInputElement): UnknownText {
  const unknown = root.querySelector<HTMLElement>(':scope > [data-ui-unknown]');
  const others = (): HTMLElement[] => [
    ...root.querySelectorAll<HTMLElement>(':scope > [data-part="message"]:not([data-ui-unknown])'),
  ];
  let before: { invalid: string | null; describedBy: string | null } | undefined;

  const put = (name: string, value: string | null): void => {
    if (value === null || value === '') input.removeAttribute(name);
    else input.setAttribute(name, value);
  };

  const show = (on: boolean): void => {
    if (!unknown || on === (before !== undefined)) return;
    unknown.hidden = !on;
    for (const message of others()) message.hidden = on;
    if (before) {
      put('aria-invalid', before.invalid);
      put('aria-describedby', before.describedBy);
      before = undefined;
      return;
    }
    before = {
      invalid: input.getAttribute('aria-invalid'),
      describedBy: input.getAttribute('aria-describedby'),
    };
    const help = root.querySelector(':scope > [data-part="help"]');
    put('aria-invalid', 'true');
    put('aria-describedby', [unknown.id, help?.id].filter(Boolean).join(' '));
  };

  return { show, text: () => (unknown?.textContent ?? '').trim() };
}
