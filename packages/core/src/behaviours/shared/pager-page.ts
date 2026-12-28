const PARTS = ['size', 'pages', 'range'] as const;
type Part = (typeof PARTS)[number];

const partOf = (root: Element, name: Part): Element | null =>
  root.querySelector(`:scope > [data-part="${name}"]`);

const takeAttributes = (element: Element, next: Element): void => {
  for (const name of element.getAttributeNames())
    if (!next.hasAttribute(name)) element.removeAttribute(name);
  for (const name of next.getAttributeNames())
    element.setAttribute(name, next.getAttribute(name) ?? '');
};

const keyOf = (item: Element): string | undefined => {
  const control = item.querySelector<HTMLElement>('[data-part]');
  const part = control?.dataset.part;
  return part === 'number' ? `number ${control?.dataset.page ?? ''}` : part;
};

const showNumbers = (list: Element, next: Element): void => {
  const kept = new Map(
    [...list.children]
      .filter((item) => keyOf(item) !== 'gap')
      .map((item) => [keyOf(item), item] as const),
  );
  const items = [...next.children].map((item) => {
    const old = kept.get(keyOf(item));
    const [control, given] = [old?.firstElementChild, item.firstElementChild];
    if (!old || !control || !given) return item;
    takeAttributes(control, given);
    return old;
  });
  for (const item of [...list.children]) if (!items.includes(item)) item.remove();
  items.forEach((item, index) => {
    if (list.children[index] !== item) list.insertBefore(item, list.children[index] ?? null);
  });
};

const showSize = (part: Element, next: Element): void => {
  const [select, given] = [part.querySelector('select'), next.querySelector('select')];
  if (!select || !given) return;
  const { value } = given;
  takeAttributes(select, given);
  select.replaceChildren(...given.children);
  select.value = value;
};

const show: Readonly<Record<Part, (part: Element, next: Element) => void>> = {
  range: (part, next) => {
    if (part.textContent !== next.textContent) part.textContent = next.textContent;
  },
  pages: showNumbers,
  size: showSize,
};

export function showPage(root: HTMLElement, next: HTMLElement): void {
  root.toggleAttribute('aria-busy', false);
  const working = next.getAttribute('aria-busy');
  if (working !== null) root.setAttribute('aria-busy', working);
  let after: Element | null = null;
  for (const name of PARTS) {
    const [part, given]: (Element | null)[] = [partOf(root, name), partOf(next, name)];
    if (part && given) show[name](part, given);
    else if (given) root.insertBefore(given, after);
    else part?.remove();
    after = partOf(root, name) ?? after;
  }
}
