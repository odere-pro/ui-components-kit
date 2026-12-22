import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindChangePreview, bindChangePreviews } from './preview-decisions.ts';

const mount = (decision = ''): HTMLElement => {
  document.body.innerHTML = `
    <section data-ui-change-preview aria-labelledby="t" data-ui-accepted="Applied"
      data-ui-rejected="Discarded" ${decision}>
      <h3 id="t" tabindex="-1">Count only the open orders</h3>
      <ol role="list"><li><span>+</span><code>line</code></li></ol>
      <div data-ui-actions hidden>
        <button type="button" data-value="apply">Apply</button>
        <button type="button" data-value="discard">Discard</button>
      </div>
      <p data-ui-word hidden></p>
      <p role="status" data-ui-status></p>
    </section>`;
  return document.querySelector<HTMLElement>('[data-ui-change-preview]') as HTMLElement;
};

const button = (root: Element, action: string) =>
  root.querySelector<HTMLButtonElement>(`[data-value="${action}"]`) as HTMLButtonElement;

const part = (root: Element, selector: string) =>
  root.querySelector<HTMLElement>(selector) as HTMLElement;

const status = (root: Element) => part(root, '[data-ui-status]').textContent;

const heard = () => {
  const events: string[] = [];
  for (const type of ['apply', 'discard']) {
    document.body.addEventListener(type, (event) => {
      events.push(`${type}:${String((event as CustomEvent).bubbles)}`);
    });
  }
  return events;
};

afterEach(() => document.body.replaceChildren());

describe('CPB-1 the ChangePreview behaviour sends Apply and Discard', () => {
  it('shows the buttons when it binds', () => {
    const root = mount();
    bindChangePreview(root);
    expect(root.querySelector<HTMLElement>('[data-ui-actions]')?.hidden).toBe(false);
  });

  it.each(['apply', 'discard'])('sends %s as a bubbling event and changes no file', (type) => {
    const root = mount();
    const events = heard();
    bindChangePreview(root);
    button(root, type).click();
    expect(events).toEqual([`${type}:true`]);
    expect(root.querySelectorAll('li')).toHaveLength(1);
  });

  it('ignores a click outside a button', () => {
    const root = mount();
    const events = heard();
    bindChangePreview(root);
    root.querySelector<HTMLElement>('code')?.click();
    expect(events).toEqual([]);
  });

  it('a held key does not send the event again', () => {
    const root = mount();
    bindChangePreview(root);
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      repeat: true,
      bubbles: true,
      cancelable: true,
    });
    button(root, 'apply').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('CPB-2 binding and cleanup', () => {
  it('binds each ChangePreview once and stops after the cleanup', () => {
    const root = mount();
    const events = heard();
    const stop = bindChangePreviews(document);
    const again = bindChangePreviews(document);
    button(root, 'apply').click();
    expect(events).toHaveLength(1);
    stop();
    again();
    button(root, 'apply').click();
    expect(events).toHaveLength(1);
    expect(root.dataset.uiBound).toBeUndefined();
  });
});

describe('CPB-3 the ChangePreview shows the decision (owner answer CP-Q3 A)', () => {
  it.each([
    ['apply', 'accepted', 'Applied'],
    ['discard', 'rejected', 'Discarded'],
  ])('after %s the buttons go and the word %s shows', async (action, decision, word) => {
    const root = mount();
    bindChangePreview(root);
    button(root, action).focus();
    button(root, action).click();
    expect(root.dataset.decision).toBe(decision);
    expect(part(root, '[data-ui-actions]').hidden).toBe(true);
    expect(part(root, '[data-ui-word]').hidden).toBe(false);
    expect(part(root, '[data-ui-word]').textContent).toBe(word);
    expect(document.activeElement).toBe(part(root, 'h3'));
    expect(part(root, 'h3').textContent).toBe('Count only the open orders');
    expect(status(root)).toBe('');
    await vi.waitFor(() => expect(status(root)).toBe(word));
  });

  it('changes nothing when the page refuses the decision', async () => {
    const root = mount();
    bindChangePreview(root);
    root.addEventListener('apply', (event) => event.preventDefault());
    button(root, 'apply').focus();
    button(root, 'apply').click();
    expect(root.dataset.decision).toBeUndefined();
    expect(part(root, '[data-ui-actions]').hidden).toBe(false);
    expect(part(root, '[data-ui-word]').hidden).toBe(true);
    expect(document.activeElement).toBe(button(root, 'apply'));
    await new Promise((done) => requestAnimationFrame(done));
    expect(status(root)).toBe('');
  });

  it('keeps the buttons hidden when the card has a decision', () => {
    const root = mount('data-decision="accepted"');
    bindChangePreview(root);
    expect(part(root, '[data-ui-actions]').hidden).toBe(true);
  });

  it('reads no late message after the cleanup', async () => {
    const root = mount();
    const stop = bindChangePreview(root);
    button(root, 'apply').click();
    stop();
    await new Promise((done) => requestAnimationFrame(done));
    expect(status(root)).toBe('');
  });
});

describe('CPB-AGENT the state of the agent follows the decision (AgentLine Q-4 B)', () => {
  const withLine = () => {
    const root = mount('data-ui-done="Done"');
    root.insertAdjacentHTML(
      'afterbegin',
      '<p data-state="waiting-for-input"><span data-part="state">Waiting for input</span></p>',
    );
    return root;
  };
  const line = (root: Element) => part(root, '[data-state]');

  it.each(['apply', 'discard'])('is done after %s', (type) => {
    const root = withLine();
    bindChangePreview(root);
    expect(line(root).textContent).toBe('Waiting for input');
    button(root, type).click();
    expect(line(root).dataset.state).toBe('done');
    expect(line(root).textContent).toBe('Done');
  });

  it('still waits for input when the page refuses the decision', () => {
    const root = withLine();
    bindChangePreview(root);
    root.addEventListener('apply', (event) => event.preventDefault());
    button(root, 'apply').click();
    expect(line(root).dataset.state).toBe('waiting-for-input');
    expect(line(root).textContent).toBe('Waiting for input');
  });
});
