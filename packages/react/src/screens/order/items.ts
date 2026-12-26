export const catalogue = {
  blanket: { name: 'Wool blanket, grey', price: 549 },
  candle: { name: 'Beeswax candle', price: 97 },
  coat: { name: 'Winter coat', price: 580 },
  hat: { name: 'Wool hat', price: 219 },
  holder: { name: 'Candle holder, brass', price: 199 },
  mittens: { name: 'Wool mittens', price: 230 },
  scarf: { name: 'Wool scarf', price: 310 },
  sheet: { name: 'Cotton sheet', price: 330 },
  shirt: { name: 'Flannel shirt', price: 385 },
  sweater: { name: 'Wool sweater', price: 495 },
  towel: { name: 'Tea towel', price: 149 },
};

export type Product = keyof typeof catalogue;
export type Item = [product: Product, pieces: number];

const itemsByOrder: Record<string, Item[]> = {
  2184: [
    ['coat', 1],
    ['sheet', 2],
  ],
  2183: [['shirt', 1]],
  2182: [
    ['blanket', 4],
    ['sweater', 1],
    ['hat', 1],
  ],
  2181: [
    ['sheet', 1],
    ['scarf', 1],
  ],
  2180: [
    ['sweater', 3],
    ['sheet', 1],
  ],
  2179: [['candle', 1]],
  2178: [
    ['blanket', 1],
    ['holder', 1],
  ],
  2177: [
    ['coat', 2],
    ['shirt', 2],
    ['sheet', 1],
  ],
  2176: [['hat', 1]],
  2175: [
    ['coat', 1],
    ['sheet', 1],
    ['hat', 1],
  ],
  2174: [
    ['sheet', 1],
    ['mittens', 1],
  ],
  2173: [
    ['coat', 4],
    ['shirt', 3],
  ],
  2172: [
    ['coat', 1],
    ['scarf', 1],
  ],
  2171: [['towel', 1]],
  2170: [
    ['coat', 1],
    ['sweater', 1],
    ['shirt', 1],
    ['mittens', 1],
  ],
  2169: [
    ['sweater', 1],
    ['mittens', 1],
  ],
  2168: [['scarf', 1]],
  2167: [
    ['shirt', 1],
    ['sheet', 2],
  ],
};

export const itemsOf = (number: string): readonly Item[] => itemsByOrder[number] ?? [];
