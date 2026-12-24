import { keepPage } from '../../compositions/shared/story.ts';
import Order from './Order.svelte';

const page = (number: string) => ({ args: { number } });

export default {
  title: 'Examples/Order/Each order',
  id: 'examples-order-pages',
  component: Order,
  tags: ['!dev', '!test', 'visual-none'],
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Order2184 = page('2184');
export const Order2183 = page('2183');
export const Order2182 = page('2182');
export const Order2181 = page('2181');
export const Order2180 = page('2180');
export const Order2179 = page('2179');
export const Order2178 = page('2178');
export const Order2177 = page('2177');
export const Order2176 = page('2176');
export const Order2175 = page('2175');
export const Order2174 = page('2174');
export const Order2173 = page('2173');
export const Order2172 = page('2172');
export const Order2171 = page('2171');
export const Order2170 = page('2170');
export const Order2169 = page('2169');
export const Order2168 = page('2168');
export const Order2167 = page('2167');
