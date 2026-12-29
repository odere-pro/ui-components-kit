import { describe, expect, it } from 'vitest';
import { keepAttributes, loadFonts } from './canvas.ts';

const elementWith = (attributes: Record<string, string>) => {
  const saved = new Map(Object.entries(attributes));
  return {
    saved,
    getAttributeNames: () => [...saved.keys()],
    getAttribute: (name: string) => saved.get(name) ?? null,
    setAttribute: (name: string, value: string) => void saved.set(name, value),
    removeAttribute: (name: string) => void saved.delete(name),
  };
};

describe('keepAttributes', () => {
  it('removes each attribute that a story adds to its root', () => {
    const root = elementWith({ id: 'storybook-root' });
    const restore = keepAttributes(root);
    root.setAttribute('style', 'inline-size: 320px');
    root.setAttribute('data-mode', 'print');
    root.setAttribute('lang', 'fr');
    restore();
    expect([...root.saved]).toEqual([['id', 'storybook-root']]);
  });

  it('puts back an attribute that a story changes or removes', () => {
    const root = elementWith({ style: 'color: red', dir: 'ltr' });
    const restore = keepAttributes(root);
    root.setAttribute('style', 'inline-size: 320px');
    root.removeAttribute('dir');
    restore();
    expect(Object.fromEntries(root.saved)).toEqual({ style: 'color: red', dir: 'ltr' });
  });

  it('gives a later story the root of the first story, without the height that the renderer holds', () => {
    const root = elementWith({ id: 'storybook-root' });
    keepAttributes(root)();
    root.setAttribute('style', 'min-height: 900px');
    const restore = keepAttributes(root);
    root.setAttribute('style', 'inline-size: 320px');
    restore();
    expect([...root.saved]).toEqual([['id', 'storybook-root']]);
  });
});

describe('loadFonts', () => {
  it('ends when each font is loaded, so the first story measures its last widths', async () => {
    const loaded: string[] = [];
    const font = (name: string) => ({
      load: async () => {
        await Promise.resolve();
        loaded.push(name);
        return {} as FontFace;
      },
    });
    await loadFonts({ fonts: [font('sans'), font('mono')] });
    expect(loaded).toEqual(['sans', 'mono']);
  });

  it('goes on when a font does not load, because the measure reports it', async () => {
    const font = { load: () => Promise.reject(new Error('no font')) };
    await expect(loadFonts({ fonts: [font] })).resolves.toBeUndefined();
  });
});
