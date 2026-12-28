import { pageChoice } from '@odere-pro/ui-components-kit-core';

export const changePages = (scope: Document | HTMLElement): (() => void) => {
  const onChange = (event: Event): void => {
    const root = event.target as HTMLElement;
    const { page } = (event as CustomEvent<{ page: number }>).detail;
    const answer = root
      .closest('[data-pager-page]')
      ?.querySelector<HTMLTemplateElement>(`template[data-page="${String(page)}"]`);
    const next = answer?.content.querySelector<HTMLElement>('[data-ui-pager]');
    if (next) pageChoice.showPage(root, next.cloneNode(true) as HTMLElement);
  };
  scope.addEventListener('changePage', onChange);
  return () => scope.removeEventListener('changePage', onChange);
};
