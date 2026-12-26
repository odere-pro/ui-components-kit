import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { browserEnv, prePaint, restoreSides, type Side } from './side-columns.ts';

const page = document.documentElement;

const share = (side: Side): string => page.style.getPropertyValue(`--ui-side-now-${side}`);

const clear = () => {
  localStorage.clear();
  for (const name of ['style', 'data-left-collapsed', 'data-right-collapsed'])
    page.removeAttribute(name);
};

beforeEach(clear);
afterEach(clear);

describe('side-columns: the saved widths come back', () => {
  const run = () => window.eval(prePaint) as unknown;
  const ways = {
    'the script before the first paint': run,
    'the restore after a page change': () => restoreSides(browserEnv(window)),
  };

  describe.each(Object.entries(ways))('%s', (_, restore) => {
    it('sets each saved width and state', () => {
      localStorage.setItem('odere-pro-left-width', '80');
      localStorage.setItem('odere-pro-right-collapsed', 'true');
      restore();
      expect(share('left')).toBe('0.8');
      expect(share('right')).toBe('');
      expect(page.hasAttribute('data-right-collapsed')).toBe(true);
      expect(page.hasAttribute('data-left-collapsed')).toBe(false);
    });

    it('sets each other value when the browser refuses one', () => {
      const saved: Record<string, string> = {
        'odere-pro-left-collapsed': 'true',
        'odere-pro-right-width': '60',
      };
      vi.stubGlobal('localStorage', {
        getItem: (key: string) => {
          if (key === 'odere-pro-left-width') throw new Error('refused');
          return saved[key] ?? null;
        },
        clear: () => undefined,
      });
      try {
        restore();
      } finally {
        vi.unstubAllGlobals();
      }
      expect(page.hasAttribute('data-left-collapsed')).toBe(true);
      expect(share('right')).toBe('0.6');
    });

    it.each(['101', '-1', '1e1', '', 'red;', '5.5'])('refuses the width "%s"', (value) => {
      localStorage.setItem('odere-pro-left-width', value);
      localStorage.setItem('odere-pro-left-collapsed', 'yes');
      restore();
      expect(share('left')).toBe('');
      expect(page.hasAttribute('data-left-collapsed')).toBe(false);
    });
  });
});
