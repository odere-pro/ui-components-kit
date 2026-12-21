export const iconSizes = { sm: 16, md: 20, lg: 24 } as const;

export type IconSize = keyof typeof iconSizes;

export const iconSize = (size: IconSize): number => iconSizes[size];
