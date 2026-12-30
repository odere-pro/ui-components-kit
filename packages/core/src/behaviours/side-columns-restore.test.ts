import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindFrame, browserEnv, prePaint, restoreSides, type Side } from './side-columns.ts';
import { comeBack } from './shared/page-return.fixtures.ts';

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

describe('S-6 a page that the browser gives back from its cache shows the saved columns', () => {
  const addFrame = () => {
    const root = document.createElement('div');
    root.innerHTML = `
      <div data-part="left-toggle" hidden><button aria-expanded="true">Pages</button></div>
      <aside data-slot="left"></aside>
      <div role="separator" tabindex="0" data-part="left-handle" aria-valuenow="50" hidden></div>`;
    document.body.append(root);
    const read = (selector: string, name: string) =>
      root.querySelector(selector)?.getAttribute(name);
    return {
      root,
      expanded: () => read('button', 'aria-expanded'),
      now: () => read('[role="separator"]', 'aria-valuenow'),
    };
  };

  const save = (width: string, collapsed: string) => {
    localStorage.setItem('odere-pro-left-width', width);
    localStorage.setItem('odere-pro-left-collapsed', collapsed);
  };

  it('takes the width and the state that another page saved, in the 2 directions', async () => {
    const frame = addFrame();
    const stop = bindFrame(frame.root, browserEnv(window));
    save('80', 'true');
    comeBack({ persisted: false });
    expect(page.hasAttribute('data-left-collapsed')).toBe(false);
    comeBack({ persisted: true });
    expect([share('left'), page.hasAttribute('data-left-collapsed')]).toEqual(['0.8', true]);
    await vi.waitFor(() => expect([frame.expanded(), frame.now()]).toEqual(['false', '80']));
    save('20', 'false');
    comeBack({ persisted: true });
    expect([share('left'), page.hasAttribute('data-left-collapsed')]).toEqual(['0.2', false]);
    await vi.waitFor(() => expect([frame.expanded(), frame.now()]).toEqual(['true', '20']));
    stop();
    frame.root.remove();
  });

  it('keeps the columns with no saved choice, and stops after the cleanup', () => {
    const frame = addFrame();
    const stop = bindFrame(frame.root, browserEnv(window));
    page.setAttribute('data-left-collapsed', '');
    comeBack({ persisted: true });
    expect(page.hasAttribute('data-left-collapsed')).toBe(true);
    stop();
    save('80', 'false');
    comeBack({ persisted: true });
    expect([share('left'), page.hasAttribute('data-left-collapsed')]).toEqual(['', true]);
    frame.root.remove();
  });
});
