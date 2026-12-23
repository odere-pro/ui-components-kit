import { bindActionButton } from './shared/action-button.ts';
import { bindEach } from './shared/bind.ts';

export const bindErrorNote = (root: HTMLElement): (() => void) =>
  bindActionButton(root, 'retry', ':scope > [data-part="body"]');

export const bindErrorNotes = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-error-note]', bindErrorNote);
