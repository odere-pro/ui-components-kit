export const layerOrder = ['reset', 'tokens', 'base', 'components'] as const;

export type LayerName = (typeof layerOrder)[number];

export const layerStatement = (): string => `@layer ${layerOrder.join(', ')};`;
