import { rootAttributes as attributesOfRoot } from '@odere-pro/ui-components-kit-core';

const namesIn = (value: unknown): string[] => {
  if (typeof value === 'string' || typeof value === 'number') return value ? [String(value)] : [];
  if (Array.isArray(value)) return value.flatMap(namesIn);
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([name, on]) => (on ? [name] : []));
};

export const rootAttributes: typeof attributesOfRoot = (own, page) =>
  attributesOfRoot(
    own,
    typeof page.class === 'object' && page.class !== null
      ? { ...page, class: namesIn(page.class).join(' ') }
      : page,
  );
