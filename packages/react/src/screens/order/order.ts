import { aura, toastMessages } from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { find, giveTitleFocus } from '../../compositions/shared/find.ts';
import { bindNote } from './note.ts';
import type { StageName } from './stages.ts';

type Next = Exclude<StageName, 'new' | 'late'>;

const isNext = (value: string): value is Next =>
  ['packing', 'sent', 'later', 'moved'].includes(value);

const showWork = (proposal: HTMLElement, works: boolean): void => {
  const light = find(proposal, '[data-ui-aura]');
  const move = find(light, 'button');
  aura.setWorking(light, works ? 'agent-2 asks Malmö for 12 boxes' : undefined);
  find(proposal, '[data-work]').hidden = !works;
  find(proposal, '[data-origin]').hidden = works;
  find<HTMLButtonElement>(proposal, 'button[data-value="later"]').disabled = works;
  if (works) move.setAttribute('aria-disabled', 'true');
  else move.removeAttribute('aria-disabled');
};

export const orderPage = (answer: () => Promise<void>): Bind =>
  bindExample('order', (root, signal) => {
    root.addEventListener('start', () => find(root, '[data-back]').click(), { signal });
    if (root.querySelector('#progress') === null) return;

    const toast = find(root, '[data-ui-toast]');
    const title = find(root, 'h1').textContent?.trim() ?? '';
    const messages: Record<Next, string> = {
      packing: `${title} is in packing`,
      sent: `${title} is marked as sent`,
      moved: '12 boxes are on the way from Malmö',
      later: 'The agent asks again tomorrow',
    };
    let isWorking = false;
    let goBack = (): void => undefined;

    const cards = (): HTMLElement[] => [
      ...root.querySelectorAll<HTMLElement>('.ui-card[data-stage]'),
    ];

    const showStage = (stage: string): void => {
      for (const part of root.querySelectorAll<HTMLElement>('[data-stage]'))
        part.hidden = !(part.dataset.stage ?? '').split(' ').includes(stage);
    };

    const go = async (stage: Next, card: HTMLElement, pressed: HTMLElement): Promise<void> => {
      if (stage === 'moved') {
        isWorking = true;
        showWork(card, true);
        await answer();
        showWork(card, false);
        isWorking = false;
        if (signal.aborted) return;
      }
      const hadFocus = card.contains(root.ownerDocument.activeElement);
      const before = card.dataset.stage ?? '';
      showStage(stage);
      goBack = () => {
        showStage(before);
        pressed.focus();
      };
      const next = cards().find(({ hidden }) => !hidden);
      if (hadFocus && next) giveTitleFocus(find(next, '[data-part="title"]'));
      toastMessages.showToast(toast, { message: messages[stage], actionLabel: 'Undo' });
    };

    root.addEventListener(
      'click',
      ({ target }) => {
        const button = (target as HTMLElement).closest<HTMLElement>('button[data-value]');
        const card = button?.closest<HTMLElement>('.ui-card[data-stage]');
        if (!button || !card || isWorking) return;
        const { value = '' } = button.dataset;
        if (isNext(value)) void go(value, card, button);
        if (value !== 'back') return;
        toastMessages.closeToast(toast);
        goBack();
      },
      { signal },
    );
    toast.addEventListener('action', () => goBack(), { signal });
    bindNote(root, signal, answer);
  });
