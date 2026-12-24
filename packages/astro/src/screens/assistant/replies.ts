type Reply = { name: string; words: RegExp; text: string };

const others: Reply = {
  name: 'others',
  words: /(?:)/,
  text: 'I read only the orders and the stock of this week. Ask me about a late order, a box or a message to a customer.',
};

export const replies: readonly Reply[] = [
  {
    name: 'message',
    words: /customer|message|tell|write/i,
    text: `Here is a text for the 3 customers. I do not send it: you do.

> Your order is late, because we wait for a box. It leaves our store on Monday, 2026-12-21.`,
  },
  {
    name: 'arrival',
    words: /when|arrive|monday|how long|which day/i,
    text: 'A box that leaves Malmö today is in the store on **Monday, 2026-12-21**. The order can go out on the same day.',
  },
  {
    name: 'stock',
    words: /malmö|stock|box|enough/i,
    text: 'Malmö uses about 10 boxes M in 1 week. With 28 left, it has enough for more than 2 weeks.',
  },
  others,
];

export const replyTo = (question: string): string =>
  (replies.find(({ words }) => words.test(question)) ?? others).name;
