import { agentStateProblems, type AgentStateProps } from '../contracts/agent/AgentState.ts';
import { agentStates } from '../contracts/agent/states.ts';
import { errorIcon } from './shared/error-icon.ts';

const ROOT = '.ui-agent-state';
const CARD = '.ui-task-card';
const TEXTS = ':scope > span:not([aria-hidden])';

type Parts = { root: HTMLElement; label: HTMLElement; step: HTMLElement | undefined };

const added = new WeakMap<HTMLElement, MutationObserver>();

const fault = (text: string): Error => new Error(`setAgentState: ${text}`);

const partsOf = (place: HTMLElement): Parts => {
  const root = place.matches(ROOT) ? place : place.querySelector<HTMLElement>(ROOT);
  const [label, ...steps] = root?.querySelectorAll<HTMLElement>(TEXTS) ?? [];
  if (!root || !label) throw fault('the element is no AgentState and holds none');
  return { root, label, step: steps.at(-1) };
};

const write = (part: HTMLElement, text: string): void => {
  const { firstChild } = part;
  if (firstChild instanceof Text) firstChild.data = text;
  else part.textContent = text;
};

const drawMark = (root: HTMLElement, isError: boolean): void => {
  const mark = isError ? ':scope > svg' : ':scope > span[aria-hidden]';
  if (root.querySelector(mark)) return;
  if (isError) return root.prepend(errorIcon(root.ownerDocument));
  const square = root.ownerDocument.createElement('span');
  square.setAttribute('aria-hidden', 'true');
  root.prepend(square);
};

const writeStep = ({ label, step }: Parts, text: string): void => {
  if (step) {
    if (step.textContent === text) return;
    write(step, text);
    for (const band of step.getAnimations?.() ?? []) {
      band.cancel();
      band.play();
    }
  } else if (text !== '') {
    const made = label.ownerDocument.createElement('span');
    made.dataset.uiAdded = '';
    made.textContent = text;
    label.after(' ', made);
  }
};

const dropAddedStep = (root: HTMLElement): void => {
  added.get(root)?.disconnect();
  added.delete(root);
  const made = root.querySelector(':scope > [data-ui-added]');
  if (made?.previousSibling instanceof Text) made.previousSibling.remove();
  made?.remove();
};

const watchAddedStep = (root: HTMLElement): void => {
  if (!root.querySelector(':scope > [data-ui-added]')) return;
  const watcher = added.get(root) ?? new MutationObserver(() => dropAddedStep(root));
  added.set(root, watcher);
  watcher.observe(root, {
    attributeFilter: ['data-state'],
    characterData: true,
    childList: true,
    subtree: true,
  });
};

const setOne = (parts: Parts, { state, label, step }: AgentStateProps): void => {
  const { root } = parts;
  if (added.get(root)?.takeRecords().length) dropAddedStep(root);
  added.get(root)?.disconnect();
  root.dataset.state = state;
  drawMark(root, state === 'error');
  write(parts.label, label);
  writeStep(partsOf(root), root.closest(CARD) ? '' : (step?.trim() ?? ''));
  watchAddedStep(root);
};

export function setAgentState(
  places: HTMLElement | readonly HTMLElement[],
  value: AgentStateProps,
): void {
  const problems = agentStateProblems(value);
  if (problems.length > 0) throw fault(problems.join('; '));
  if (!agentStates.includes(value.state))
    throw fault(`state: "${String(value.state)}" is not an agent state`);
  const found = (places instanceof HTMLElement ? [places] : places).map(partsOf);
  for (const parts of found) setOne(parts, value);
}
