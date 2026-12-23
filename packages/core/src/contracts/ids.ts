let count = 0;

export const partId = (component: string, part: string, key?: string): string => {
  if (key !== undefined) return `ui-${component}-${part}-${key.replace(/[^\w-]/g, '')}`;
  count += 1;
  return `ui-${component}-${part}-${count.toString(36)}`;
};
