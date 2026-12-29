export const closeTabs = (scope: Document | HTMLElement): (() => void) => {
  const onClose = (event: Event): void => {
    const root = event.target as HTMLElement;
    const page = root.closest<HTMLElement>('[data-tabs-page]');
    if (page?.dataset.refuses === 'true') event.preventDefault();
    if (page?.dataset.refuses !== 'false') return;
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    const tab = root.querySelector(`[role="tab"][data-value="${value}"]`);
    root.ownerDocument.getElementById(tab?.getAttribute('aria-controls') ?? '')?.remove();
    tab?.parentElement?.remove();
  };
  scope.addEventListener('closeTab', onClose);
  return () => scope.removeEventListener('closeTab', onClose);
};
