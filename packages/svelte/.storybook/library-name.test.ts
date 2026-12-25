import { afterEach, describe, expect, it, vi } from 'vitest';
import { nameTheTab, tabTitle } from './library-name.ts';

describe('tabTitle', () => {
  it('starts with the library and leaves out the word Storybook', () => {
    expect(tabTitle('Components / Button - Default ⋅ Storybook')).toBe(
      'Svelte ⋅ Components / Button - Default',
    );
    expect(tabTitle('Storybook')).toBe('Svelte');
    expect(tabTitle('')).toBe('Svelte');
  });

  it('gives a title with the library back as it is', () => {
    expect(tabTitle('Svelte ⋅ Components / Button - Default')).toBe(
      'Svelte ⋅ Components / Button - Default',
    );
    expect(tabTitle('Svelte')).toBe('Svelte');
  });
});

describe('nameTheTab', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('names the tab at the start and after each change of the story', () => {
    let changed = () => {};
    vi.stubGlobal(
      'MutationObserver',
      class {
        constructor(run: () => void) {
          changed = run;
        }
        observe() {}
      },
    );
    const page = { title: 'Storybook', head: {} } as Document;
    nameTheTab(page);
    expect(page.title).toBe('Svelte');
    page.title = 'Components / Link - Default ⋅ Storybook';
    changed();
    expect(page.title).toBe('Svelte ⋅ Components / Link - Default');
  });
});
