export function watchContent(root: Node, selector: string, tell: () => void): () => void {
  const holds = (node: Node): boolean =>
    node instanceof Element && (node.matches(selector) || node.querySelector(selector) !== null);
  const watcher = new MutationObserver((changes) => {
    if (changes.some(({ addedNodes }) => [...addedNodes].some(holds))) tell();
  });
  watcher.observe(root, { childList: true, subtree: true });
  return () => watcher.disconnect();
}
