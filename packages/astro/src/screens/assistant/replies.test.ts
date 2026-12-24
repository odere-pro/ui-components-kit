import { describe, expect, it } from 'vitest';
import { proposal } from './data.ts';
import { replyTo } from './replies.ts';

describe('the assistant', () => {
  it.each([
    ['When do the boxes arrive?', 'arrival'],
    ['Write to the customers', 'message'],
    ['Does Malmö keep enough boxes?', 'stock'],
    ['What is the weather?', 'others'],
  ])('answers "%s" with the reply %s', (question, name) => {
    expect(replyTo(question)).toBe(name);
  });

  it('moves boxes and loses none', () => {
    const sumOf = (change: string): number =>
      proposal.lines
        .filter((line) => line.change === change)
        .reduce((sum, { text }) => sum + Number(text.split(', ').at(-1)), 0);
    expect(sumOf('added')).toBe(sumOf('removed'));
  });
});
