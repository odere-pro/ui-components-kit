type Attributed = Pick<
  Element,
  'getAttributeNames' | 'getAttribute' | 'setAttribute' | 'removeAttribute'
>;

const firstAttributes = new WeakMap<Attributed, ReadonlyMap<string, string>>();

const attributesOf = (element: Attributed) =>
  new Map(element.getAttributeNames().map((name) => [name, element.getAttribute(name) ?? '']));

export const keepAttributes = (element: Attributed): (() => void) => {
  const first = firstAttributes.get(element) ?? attributesOf(element);
  firstAttributes.set(element, first);
  return () => {
    for (const name of element.getAttributeNames())
      if (!first.has(name)) element.removeAttribute(name);
    for (const [name, value] of first) element.setAttribute(name, value);
  };
};

export const paintFrame = (view: Window): void => {
  const frame = view.frameElement as HTMLElement | null;
  if (frame === null) return;
  frame.style.background = view.getComputedStyle(view.document.documentElement).backgroundColor;
};

export const scrollAtOnce = (view: Window): void => {
  view.document.documentElement.style.scrollBehavior = 'auto';
};

export const scrollToStart = (view: Window): void => {
  view.scrollTo({ top: view.scrollY, left: 0 });
  view.document.documentElement.style.removeProperty('scroll-behavior');
};

export const loadFonts = async ({ fonts }: { fonts: Iterable<Pick<FontFace, 'load'>> }) => {
  await Promise.allSettled([...fonts].map((font) => font.load()));
};
