import {
  filters,
  reviewFlow,
  stateLabels,
  toastMessages,
  type AgentStateName,
} from '@odere-pro/ui-components-kit-core';
import { bindExample, type Bind } from '../../compositions/shared/bind-example.ts';
import { find, giveTitleFocus } from '../../compositions/shared/find.ts';
import { bindLogToggle } from '../../compositions/shared/log-toggle.ts';
import { tasks } from './data.ts';
import {
  countIn,
  figuresOf,
  phases,
  stateOf,
  type Phase,
  type Placed,
  type Task,
} from './tasks.ts';

const labelOf = (button: HTMLElement): HTMLElement => find(button, '[data-part="label"]');

const partsOf = (count: number): string => `${String(count)} ${count === 1 ? 'part' : 'parts'}`;

export const agentTasks = (answer: () => Promise<void>): Bind =>
  bindExample('agent-tasks', (root, signal) => {
    const board = find(root, '[data-board]');
    const opened = find(root, '[data-open-task]');
    const bar = find(board, '[data-filter]');
    const empty = find(board, '.ui-empty-state');
    const toast = find(root, '[data-ui-toast]');
    const rows = [...board.querySelectorAll<HTMLElement>('li[data-task]')];
    const places = new Map<string, Placed & { task: Task }>(
      tasks.map((task) => [task.id, { task, phase: task.phases[0] }]),
    );

    const rowOf = (id: string): HTMLElement => find(board, `li[data-task="${id}"]`);
    const viewOf = (id: string): HTMLElement => find(opened, `[data-view="${id}"]`);
    const say = (message: string): void => toastMessages.showToast(toast, { message });

    const showState = (place: HTMLElement, state: AgentStateName): void => {
      const { content } = find<HTMLTemplateElement>(root, `template[data-agent-state="${state}"]`);
      find(place, '.ui-agent-state').replaceWith(content.cloneNode(true));
    };

    const showFigures = (): void => {
      const all = [...places.values()];
      const states = all.map(({ phase }) => stateOf(phase));
      const tiles = board.querySelectorAll<HTMLElement>('.ui-stat-tiles > [data-part="tile"]');
      figuresOf(all).forEach(({ value, base }, index) => {
        const tile = tiles[index];
        if (tile === undefined) return;
        find(tile, '[data-part="value"]').textContent = value;
        find(tile, '[data-part="base"]').textContent = base;
      });
      for (const chip of bar.querySelectorAll<HTMLElement>('button[data-value]')) {
        const filter = (chip.dataset.value ?? '') as AgentStateName | '';
        const name = filter === '' ? 'All' : stateLabels[filter];
        labelOf(chip).textContent = `${name} ${String(countIn(states, filter))}`;
      }
      find(bar, 'button[aria-pressed="true"]').click();
    };

    const moveTo = (id: string, phase: Phase): void => {
      const place = places.get(id);
      if (place === undefined) return;
      place.phase = phase;
      const row = rowOf(id);
      const view = viewOf(id);
      row.dataset.values = stateOf(phase);
      labelOf(find(row, 'button')).textContent = phases[phase].open;
      showState(row, stateOf(phase));
      showState(view, stateOf(phase));
      for (const part of view.querySelectorAll<HTMLElement>('[data-phase]'))
        part.hidden = !(part.dataset.phase ?? '').split(' ').includes(phase);
      showFigures();
    };

    const open = (id: string): void => {
      board.hidden = true;
      opened.hidden = false;
      for (const view of opened.querySelectorAll<HTMLElement>('[data-view]'))
        view.hidden = view.dataset.view !== id;
      giveTitleFocus(find(viewOf(id), 'h2'));
      opened.scrollIntoView({ block: 'start' });
    };

    const back = (id: string): void => {
      const row = rowOf(id);
      opened.hidden = true;
      board.hidden = false;
      if (row.hidden) find(bar, 'button[data-value=""]').click();
      find(row, 'button').focus();
    };

    const showFile = (panel: HTMLElement, file: string): void => {
      for (const part of panel.querySelectorAll<HTMLElement>('[data-file]'))
        part.hidden = part.dataset.file !== file;
    };

    const isReadyToCommit = (panel: HTMLElement): boolean => {
      const waiting = panel.querySelectorAll('[data-ui-hunk]:not([data-decision])');
      const next = waiting[0];
      if (next === undefined) {
        if (panel.querySelector('[data-decision="accepted"]')) return true;
        say('You rejected each part, so there is nothing to commit');
        return false;
      }
      const file = next.closest<HTMLElement>('[data-file]')?.dataset.file ?? '';
      find(panel, `button[data-value="${file}"]`).click();
      find(next as HTMLElement, 'button[data-value="accept"]').focus();
      say(`${partsOf(waiting.length)} still ${waiting.length === 1 ? 'needs' : 'need'} a decision`);
      return false;
    };

    const commit = async (panel: HTMLElement, { id, branch }: Task): Promise<void> => {
      const button = find(panel, 'button[data-value="commit"]');
      if (button.getAttribute('aria-disabled') === 'true' || !isReadyToCommit(panel)) return;
      const parts = panel.querySelectorAll('[data-decision="accepted"]').length;
      button.setAttribute('aria-disabled', 'true');
      labelOf(button).textContent = `Commits ${partsOf(parts)}`;
      await answer();
      if (signal.aborted) return;
      const inView = !viewOf(id).hidden && !opened.hidden;
      reviewFlow.closeReviewPanel(panel);
      moveTo(id, 'done');
      if (inView) back(id);
      say(`${partsOf(parts)} committed to ${branch}`);
    };

    const tryAgain = async ({ id, agent }: Task): Promise<void> => {
      moveTo(id, 'working');
      giveTitleFocus(find(viewOf(id), 'h2'));
      await answer();
      if (signal.aborted) return;
      moveTo(id, 'ready');
      say(`${agent} is ready for your review`);
    };

    const sendAnswer = ({ id }: Task): void => {
      const view = viewOf(id);
      const choice = find<HTMLInputElement>(view, 'input:checked');
      const said = find(view, '[data-answer]');
      said.textContent = `You answered: ${choice.labels?.[0]?.textContent?.trim() ?? ''}`;
      said.hidden = false;
      moveTo(id, 'working');
      giveTitleFocus(find(view, 'h2'));
    };

    const taskOf = (target: EventTarget | null): Task => {
      const id = (target as HTMLElement).closest<HTMLElement>('[data-view]')?.dataset.view ?? '';
      const place = places.get(id);
      if (place === undefined) throw new Error(`no task ${id}`);
      return place.task;
    };

    const stops = [filters.bindFilters(bar, rows), bindLogToggle(root)];
    signal.addEventListener('abort', () => stops.forEach((stop) => stop()));
    const on = (target: HTMLElement, name: string, run: (event: Event) => void): void =>
      target.addEventListener(name, run, { signal });

    on(bar, 'click', () => {
      empty.hidden = rows.some((row) => !row.hidden);
    });
    on(empty, 'start', () => {
      const all = find(bar, 'button[data-value=""]');
      all.click();
      all.focus();
    });
    on(board, 'review', ({ target }) =>
      open((target as HTMLElement).closest<HTMLElement>('[data-task]')?.dataset.task ?? ''),
    );
    on(opened, 'click', ({ target }) => {
      const button = (target as HTMLElement).closest<HTMLElement>('button[data-value]');
      if (button?.dataset.value === 'back')
        back(taskOf(find(opened, '[data-view]:not([hidden]) > h2')).id);
      if (button?.dataset.value === 'answer') sendAnswer(taskOf(button));
    });
    on(opened, 'showFile', (event) =>
      showFile(event.target as HTMLElement, (event as CustomEvent<{ file: string }>).detail.file),
    );
    on(opened, 'retry', ({ target }) => void tryAgain(taskOf(target)));
    on(opened, 'commit', (event) => {
      event.preventDefault();
      void commit(event.target as HTMLElement, taskOf(event.target));
    });
  });
