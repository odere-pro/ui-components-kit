export type SummaryToggle = { open: boolean };

export function bindSummary(button: HTMLButtonElement): () => void {
  const onClick = (): void => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.dispatchEvent(
      new CustomEvent<SummaryToggle>('summary-toggle', { bubbles: true, detail: { open } }),
    );
  };
  button.addEventListener('click', onClick);
  button.dataset.uiBound = '';
  return () => {
    button.removeEventListener('click', onClick);
    delete button.dataset.uiBound;
  };
}

export function bindSummaries(root: ParentNode): () => void {
  const lines = root.querySelectorAll<HTMLButtonElement>(
    'button[data-ui-summary]:not([data-ui-bound])',
  );
  const stops = [...lines].map(bindSummary);
  return () => stops.forEach((stop) => stop());
}
