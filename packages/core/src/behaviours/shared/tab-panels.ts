import { firstControl } from './controls.ts';

const NAMES = ['role', 'aria-labelledby', 'tabindex', 'hidden'] as const;

type TabPanels = {
  show: (tabs: readonly HTMLElement[], current: HTMLElement | undefined) => void;
  stop: () => void;
};

const put = (element: HTMLElement, name: string, value: string | null): void => {
  if (value === null) element.removeAttribute(name);
  else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
};

export function tabPanels(page: Document): TabPanels {
  const first = new Map<HTMLElement, (string | null)[]>();

  const show = (tabs: readonly HTMLElement[], current: HTMLElement | undefined): void => {
    for (const panel of first.keys()) if (!panel.isConnected) first.delete(panel);
    const shown = new Set<HTMLElement>();
    for (const tab of tabs) {
      const panel = page.getElementById(tab.getAttribute('aria-controls') ?? '');
      if (!panel) continue;
      if (!first.has(panel))
        first.set(
          panel,
          NAMES.map((name) => panel.getAttribute(name)),
        );
      put(panel, 'role', 'tabpanel');
      put(panel, 'aria-labelledby', tab.id);
      put(panel, 'tabindex', firstControl(panel) ? null : '0');
      if (tab === current) shown.add(panel);
    }
    for (const panel of first.keys()) put(panel, 'hidden', shown.has(panel) ? null : '');
  };

  return {
    show,
    stop: () => {
      for (const [panel, values] of first)
        NAMES.forEach((name, index) => put(panel, name, values[index] ?? null));
      first.clear();
    },
  };
}
