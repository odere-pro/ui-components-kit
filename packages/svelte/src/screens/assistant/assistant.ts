import { compose, errorRetry } from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { find } from '../../compositions/shared/find.ts';
import { bindLogToggle } from '../../compositions/shared/log-toggle.ts';
import { agent } from './data.ts';
import { replyTo } from './replies.ts';

const work = ['reads the orders', 'writes a reply'].map((words) => `${agent} ${words}`);

export const assistant = (answer: () => Promise<void>): Bind =>
  bindExample('assistant', (root, signal) => {
    const log = find(root, '[data-messages]');
    const list = find(log, 'ol');
    const composer = find(root, '[data-ui-composer]');
    const field = find(composer, 'textarea');
    let run: AbortController | undefined;

    const showEnd = (): void => {
      log.scrollTop = log.scrollHeight;
      if (composer.contains(document.activeElement)) composer.scrollIntoView({ block: 'nearest' });
    };

    const add = (name: string, text?: string): HTMLElement => {
      const { content } = find<HTMLTemplateElement>(root, `template[data-message="${name}"]`);
      const message = find(content, 'li').cloneNode(true) as HTMLElement;
      if (text !== undefined) find(message, '[data-text]').textContent = text;
      list.append(message);
      showEnd();
      return message;
    };

    const showError = (question: string): void => {
      const message = add('no-answer');
      errorRetry.bindErrorNote(find(message, '[data-ui-error-note]'));
      message.dataset.noAnswer = '';
      message.addEventListener('retry', () => {
        field.focus();
        void ask(question);
      });
      showEnd();
    };

    const end = (): void => {
      run = undefined;
      compose.setWorking(composer, undefined);
    };

    const ask = async (question: string): Promise<void> => {
      const own = new AbortController();
      run = own;
      list.querySelector('[data-no-answer]')?.remove();
      try {
        for (const words of work) {
          compose.setWorking(composer, words);
          await answer();
          if (own.signal.aborted || signal.aborted) return;
        }
        end();
        add(replyTo(question));
      } catch {
        if (own.signal.aborted || signal.aborted) return;
        end();
        showError(question);
      }
    };

    composer.addEventListener(
      'send',
      (event) => {
        if (run !== undefined) return event.preventDefault();
        const { text } = (event as CustomEvent<{ text: string }>).detail;
        add('you', text);
        void ask(text);
      },
      { signal },
    );
    composer.addEventListener(
      'stop',
      () => {
        run?.abort();
        end();
        add('stopped');
      },
      { signal },
    );
    for (const decision of ['apply', 'discard'])
      root.addEventListener(decision, () => add(decision), { signal });
    signal.addEventListener('abort', bindLogToggle(root));
    log.scrollTop = log.scrollHeight;
  });
