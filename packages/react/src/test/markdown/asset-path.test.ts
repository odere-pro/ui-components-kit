import { expect, it } from 'vitest';
import { assetPath } from './asset-path.ts';

it('gives the path of a full address, and keeps an address that is a path', () => {
  const page = new URL('file:///svelte/assets/order-path.svg');
  expect(assetPath(page.href)).toBe('/svelte/assets/order-path.svg');
  expect(assetPath('/src/order-path.svg')).toBe('/src/order-path.svg');
});
