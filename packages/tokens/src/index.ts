export const tokenPrefix = '--ui-';

export const tokenName = (name: string): string => `${tokenPrefix}${name}`;

export const tokenVar = (name: string): string => `var(${tokenName(name)})`;
