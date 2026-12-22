import { bindActionButton } from './shared/action-button.ts';
import { bindEach } from './shared/bind.ts';

export const bindTaskCard = (root: HTMLElement): (() => void) => bindActionButton(root, 'review');

export const bindTaskCards = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-task-card]', bindTaskCard);
