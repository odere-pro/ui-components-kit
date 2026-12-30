export type PageEvents = Pick<Window, 'addEventListener' | 'removeEventListener'>;

export function onPageReturn(page: PageEvents | undefined, run: () => void): () => void {
  const onShow = ({ persisted }: PageTransitionEvent): void => {
    if (persisted) run();
  };
  page?.addEventListener('pageshow', onShow);
  return () => page?.removeEventListener('pageshow', onShow);
}
