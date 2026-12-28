const isStoryPart = (node: Node): boolean =>
  !(node instanceof Element && node.matches('[data-storybook-astro-loading]'));

export const onNextDraw = (page: Document, run: () => void): void => {
  const root = page.getElementById('storybook-root');
  if (root === null) return;
  const observer = new MutationObserver((records) => {
    if (!records.some(({ addedNodes }) => [...addedNodes].some(isStoryPart))) return;
    observer.disconnect();
    run();
  });
  observer.observe(root, { childList: true });
};
