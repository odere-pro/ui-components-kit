import { expect, test } from 'vitest';
import { bindOnPages } from './page-binds.ts';

const visit = (options: { restore?: () => void } = {}) => {
  const page = new EventTarget();
  const log: string[] = [];
  bindOnPages(
    () => {
      log.push('bind');
      return () => log.push('stop');
    },
    { ...options, page },
  );
  const fire = (...names: string[]) =>
    names.forEach((name) => page.dispatchEvent(new Event(`astro:${name}`)));
  return { log, fire };
};

test('M-8 a page with no router binds 1 time, at once', () => {
  expect(visit().log).toEqual(['bind']);
});

test('M-8 the first page load of the router does not bind again', () => {
  const { log, fire } = visit();
  fire('page-load');
  expect(log).toEqual(['bind']);
});

test('M-8 each page change stops the bind before the swap and binds 1 time after it', () => {
  const { log, fire } = visit();
  fire('page-load', 'before-swap', 'after-swap');
  expect(log).toEqual(['bind', 'stop']);
  fire('page-load', 'before-swap', 'after-swap', 'page-load');
  expect(log).toEqual(['bind', 'stop', 'bind', 'stop', 'bind']);
});

test('M-8 restore runs before the first bind and at each swap, before the new page shows', () => {
  const steps: string[] = [];
  const { fire } = visit({ restore: () => steps.push('restore') });
  fire('page-load');
  expect(steps).toEqual(['restore']);
  fire('before-swap', 'after-swap');
  expect(steps).toEqual(['restore', 'restore']);
});
