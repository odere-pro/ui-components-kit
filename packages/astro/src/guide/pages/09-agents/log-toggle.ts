export const bindLogToggle = (scope: HTMLElement): (() => void) => {
  const onToggle = (event: Event): void => {
    const summary = event.target as HTMLElement;
    const { open } = (event as CustomEvent<{ open: boolean }>).detail;
    const log = summary.parentElement?.querySelector<HTMLElement>('.ui-progress-log');
    summary.setAttribute('aria-expanded', String(open));
    if (log) log.hidden = !open;
  };
  scope.addEventListener('summaryToggle', onToggle);
  return () => scope.removeEventListener('summaryToggle', onToggle);
};
