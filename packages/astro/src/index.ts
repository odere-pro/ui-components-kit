export const componentClass = (component: string, variant?: string): string => {
  const base = `ui-${component}`;
  return variant === undefined ? base : `${base} ${base}--${variant}`;
};
