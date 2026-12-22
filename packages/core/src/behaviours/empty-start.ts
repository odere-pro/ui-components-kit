import { bindActionButton } from './shared/action-button.ts';
import { bindEach } from './shared/bind.ts';

export const bindEmptyState = (root: HTMLElement): (() => void) => bindActionButton(root, 'start');

export const bindEmptyStates = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-empty-state]', bindEmptyState);
