import { bindMore } from './shared/app-nav-more.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { bindDisclosure } from './shared/disclosure.ts';

export function bindAppNav(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button[aria-expanded]');
    if (!button) return undefined;
    const stops = [bindDisclosure(root, button), bindMore(root)];
    button.hidden = false;
    return () => {
      button.hidden = true;
      stops.forEach((stop) => stop());
    };
  });
}

export const bindAppNavs = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-app-nav]', bindAppNav);
