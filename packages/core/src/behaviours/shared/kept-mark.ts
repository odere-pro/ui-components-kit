const placeOf = (option: HTMLElement): string =>
  option.getAttribute('href') ?? `value ${option.dataset.value ?? ''}`;

const groupOf = (option: HTMLElement): string | null | undefined =>
  option.closest('[role="group"]')?.getAttribute('aria-label');

export const sameResult = (
  list: HTMLElement,
  last: HTMLElement | undefined,
): (() => HTMLElement | undefined) => {
  if (!last) return () => undefined;
  const place = placeOf(last);
  const group = groupOf(last);
  return () => {
    const same = [...list.querySelectorAll<HTMLElement>('[role="option"]')].filter(
      (option) => !option.hidden && placeOf(option) === place,
    );
    return same.find((option) => groupOf(option) === group) ?? same[0];
  };
};
