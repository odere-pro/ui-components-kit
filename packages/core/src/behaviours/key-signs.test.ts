import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindKbd, bindKbds } from './key-signs.ts';

const set = (mac: string, words: string, sign: string): string =>
  `<span data-part="keys" data-ui-mac="${mac}"${mac === 'true' ? ' hidden=""' : ''}><span class="ui-visually-hidden">${words}</span><kbd data-part="sign" aria-hidden="true">${sign}</kbd></span>`;

const markup = `<span class="ui-kbd" data-part="root" data-ui-kbd="">${set('false', 'Control K', 'Ctrl')}${set('true', 'Command K', 'Cmd')}</span>`;

const page = (html: string = markup): HTMLElement => {
  document.body.innerHTML = html;
  return document.body.firstElementChild as HTMLElement;
};

const onPlatform = (platform: string): void => {
  vi.spyOn(navigator, 'platform', 'get').mockReturnValue(platform);
};

const shown = (root: HTMLElement): string[] =>
  [...root.querySelectorAll<HTMLElement>('[data-part="keys"]')]
    .filter((keys) => !keys.hidden)
    .map((keys) => keys.querySelector('.ui-visually-hidden')?.textContent ?? '');

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('DS-1 keySigns: the keys of the computer', () => {
  it('shows keys until a bind, also when the module loads on a Mac', async () => {
    onPlatform('MacIntel');
    const root = page();
    vi.resetModules();
    await import('./key-signs.ts');
    expect(shown(root)).toEqual(['Control K']);
  });

  it('shows only the Mac set and its words on a Mac', () => {
    onPlatform('MacIntel');
    const root = page();
    bindKbd(root);
    expect(shown(root)).toEqual(['Command K']);
  });

  it('shows only keys and label on another computer', () => {
    onPlatform('Win32');
    const root = page();
    bindKbd(root);
    expect(shown(root)).toEqual(['Control K']);
  });

  it('does nothing at a second bind', () => {
    onPlatform('MacIntel');
    const root = page();
    bindKbd(root);
    onPlatform('Win32');
    const stopSecond = bindKbd(root);
    expect(shown(root)).toEqual(['Command K']);
    stopSecond();
    expect(shown(root)).toEqual(['Command K']);
  });

  it('puts the first markup back at the cleanup, 1 time', () => {
    onPlatform('MacIntel');
    const root = page();
    const stop = bindKbd(root);
    stop();
    expect(document.body.innerHTML).toBe(markup);
    bindKbd(root);
    stop();
    expect(shown(root)).toEqual(['Command K']);
  });

  it('does not bind a Kbd with 1 set only', () => {
    const root = page('<span class="ui-kbd"><span data-part="keys"></span></span>');
    bindKbd(root);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('binds each Kbd of a page, also the scope itself', () => {
    onPlatform('MacIntel');
    const first = page(`${markup}<div>${markup}</div>`);
    const stop = bindKbds(document.body);
    const roots = [...document.querySelectorAll<HTMLElement>('[data-ui-kbd]')];
    expect(roots.map(shown)).toEqual([['Command K'], ['Command K']]);
    stop();
    expect(roots.map(shown)).toEqual([['Control K'], ['Control K']]);
    bindKbds(first);
    expect(roots.map(shown)).toEqual([['Command K'], ['Control K']]);
  });
});
