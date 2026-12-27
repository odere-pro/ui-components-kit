type Place = { left: number; top: number };
type Load = (path: string) => Promise<() => void>;

const indexNow = (): number | undefined =>
  (history.state as { index?: number } | null)?.index ?? undefined;

const linkOf = (event: MouseEvent): HTMLAnchorElement | null => {
  const isPlain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey;
  if (event.defaultPrevented || !isPlain || !(event.target instanceof Element)) return null;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  return link?.origin === location.origin && link.target === '' ? link : null;
};

export const startNavigation = (load: Load): void => {
  const places = new Map<number, Place>();
  let index = indexNow() ?? 0;
  let shown = location.pathname;
  let turn = 0;

  const keepPlace = () => places.set(index, { left: scrollX, top: scrollY });

  const arrive = async (place?: Place): Promise<void> => {
    turn += 1;
    const own = turn;
    const { pathname, hash } = location;
    if (pathname !== shown) {
      const show = await load(pathname);
      if (own !== turn) return;
      shown = pathname;
      show();
    }
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const target = hash === '' ? null : document.getElementById(decodeURIComponent(hash.slice(1)));
    if (place) scrollTo(place);
    else if (target) target.scrollIntoView();
    else scrollTo({ left: 0, top: 0 });
  };

  const addEntry = () => {
    index += 1;
  };

  history.scrollRestoration = 'manual';
  history.replaceState({ index }, '');

  document.addEventListener('click', (event) => {
    const link = linkOf(event);
    if (link === null) return;
    keepPlace();
    if (link.pathname === location.pathname && link.hash !== '') return;
    event.preventDefault();
    addEntry();
    history.pushState({ index }, '', link.href);
    void arrive();
  });

  window.addEventListener('popstate', () => {
    const next = indexNow();
    if (next === undefined) {
      addEntry();
      history.replaceState({ index }, '');
      return;
    }
    if (next === index) return;
    keepPlace();
    index = next;
    void arrive(places.get(index));
  });
};
