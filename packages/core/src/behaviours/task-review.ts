const onKey = (event: KeyboardEvent): void => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
};

export function bindTaskCard(root: HTMLElement): () => void {
  const button = root.querySelector<HTMLButtonElement>(':scope > button[data-value="review"]');
  if (!button) return () => undefined;
  const onClick = (): void => {
    root.dispatchEvent(new CustomEvent('review', { bubbles: true }));
  };
  button.addEventListener('click', onClick);
  button.addEventListener('keydown', onKey);
  button.hidden = false;
  return () => {
    button.removeEventListener('click', onClick);
    button.removeEventListener('keydown', onKey);
    button.hidden = true;
  };
}

export function bindTaskCards(scope: ParentNode): () => void {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-ui-task-card]')]
    .filter((root) => root.dataset.uiBound === undefined)
    .filter((root) => root.querySelector(':scope > button[data-value="review"]') !== null)
    .map((root) => {
      root.dataset.uiBound = '';
      const stop = bindTaskCard(root);
      return () => {
        delete root.dataset.uiBound;
        stop();
      };
    });
  return () => stops.forEach((stop) => stop());
}
