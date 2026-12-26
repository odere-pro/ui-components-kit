export type Native = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export const copy = <T>(value: T | null | undefined): T | undefined => {
  if (Array.isArray(value)) return [...value] as T;
  return value === null || typeof value === 'object' || Number.isNaN(value) ? undefined : value;
};

export const isBlank = (value: unknown): boolean =>
  typeof value === 'string' ? value.trim() === '' : Array.isArray(value) && value.length === 0;

export const isSame = (one: unknown, other: unknown): boolean =>
  Array.isArray(one) && Array.isArray(other)
    ? one.length === other.length && one.every((item, i) => item === other[i])
    : one === other;

export const nativesIn = (root: HTMLElement): Native[] => [
  ...root.querySelectorAll<Native>('input, textarea, select'),
];

const isTick = (control: Native): control is HTMLInputElement =>
  control instanceof HTMLInputElement && /^(checkbox|radio)$/.test(control.type);

export const isChanged = (control: Native): boolean => {
  if (control instanceof HTMLSelectElement)
    return [...control.options].some(
      (option) => option.matches(':checked') !== option.defaultSelected,
    );
  return isTick(control)
    ? control.checked !== control.defaultChecked
    : control.value !== control.defaultValue;
};

export const eventOf = (root: HTMLElement, heard?: Event): Event => {
  if (heard?.target instanceof Node && root.contains(heard.target)) return heard;
  const natives = nativesIn(root);
  const target = natives.find((control) => isTick(control) && control.checked) ?? natives[0];
  return Object.defineProperty(new Event('change', { bubbles: true }), 'target', { value: target });
};
