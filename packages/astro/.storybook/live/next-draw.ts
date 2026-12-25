export const onNextDraw = (page: Document, run: () => void): void => {
  const root = page.getElementById('storybook-root');
  if (root === null) return;
  const observer = new MutationObserver((records) => {
    if (!records.some(({ addedNodes }) => addedNodes.length > 0)) return;
    observer.disconnect();
    run();
  });
  observer.observe(root, { childList: true });
};
