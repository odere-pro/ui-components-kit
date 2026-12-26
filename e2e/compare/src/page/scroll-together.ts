type Place = { top: number; left: number };

const isScroller = (element: Element): boolean => {
  const { scrollHeight, clientHeight, scrollWidth, clientWidth } = element;
  if (scrollHeight <= clientHeight && scrollWidth <= clientWidth) return false;
  const style = element.ownerDocument.defaultView?.getComputedStyle(element);
  return /auto|scroll/.test(`${style?.overflowX} ${style?.overflowY}`);
};

const scrollersIn = (page: Document): Element[] => {
  const root = page.scrollingElement;
  const inside = [...page.body.querySelectorAll('*')].filter(isScroller);
  return root === null ? inside : [root, ...inside.filter((element) => element !== root)];
};

export const scrollTogether = (pages: () => Document[]): ((page: Document) => void) => {
  const given = new WeakMap<Element, Place>();

  const follow = (page: Document, event: Event): void => {
    const target = event.target === page ? page.scrollingElement : (event.target as Element);
    if (target === null) return;
    const { scrollTop: top, scrollLeft: left } = target;
    const own = given.get(target);
    if (own?.top === top && own.left === left) return;
    given.delete(target);
    const place = scrollersIn(page).indexOf(target);
    if (place === -1) return;
    for (const other of pages().filter((one) => one !== page)) {
      const twin = scrollersIn(other)[place];
      if (twin === undefined) continue;
      twin.scrollTo({ top, left, behavior: 'instant' });
      given.set(twin, { top: twin.scrollTop, left: twin.scrollLeft });
    }
  };

  return (page) => {
    page.addEventListener('scroll', (event) => follow(page, event), {
      capture: true,
      passive: true,
    });
  };
};
