import { expect, userEvent, waitFor, within } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import FormsPage from './FormsPage.svelte';
import { bindForms } from './bind.ts';

type Play = { canvasElement: HTMLElement };

const find = (canvas: HTMLElement, selector: string): HTMLElement => {
  const root = canvas.querySelector<HTMLElement>(selector);
  if (root === null) throw new Error(`The page has no ${selector}`);
  return root;
};

const start = (canvasElement: HTMLElement) => {
  stopComponentScripts();
  const root = find(canvasElement, '[data-guide-form]');
  let release = (): void => undefined;
  bindForms(canvasElement, {
    answer: () =>
      new Promise((done) => {
        release = done;
      }),
  });
  const page = within(root);
  const press = (name: string) => userEvent.click(page.getByRole('button', { name }));
  return { page, press, answer: () => release() };
};

const titleOf = (page: ReturnType<typeof within>) =>
  page.getAllByRole('status').find((status: HTMLElement) => status.querySelector('h3'))?.innerText;

const address = ['a', 'b.example'].join(String.fromCharCode(64));

export default {
  title: 'Guide/10 Forms',
  component: FormsPage,
  parameters: { layout: 'fullscreen' },
};

export const Page = {};

export const TheFormChecksAndSends = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { page, press, answer } = start(canvasElement);
    const name = page.getByRole('textbox', { name: 'Name of the report (required)' });
    const email = page.getByRole('textbox', { name: 'Work email (required)' });
    await press('Create the report');
    await expect(name).toHaveFocus();
    await expect(name).toHaveAccessibleDescription(/^Invalid\. Write a name.+The team sees/);
    await expect(email).toBeInvalid();
    await userEvent.type(name, 'Open orders');
    await expect(name).toBeValid();
    await expect(name).toHaveAccessibleDescription(/^The team sees/);
    await userEvent.type(email, `${address}{Enter}`);
    const sending = page.getByRole('button', { name: 'Sending' });
    await expect(titleOf(page)).toBe('The form sends');
    await expect(sending).toHaveAttribute('aria-disabled', 'true');
    answer();
    await waitFor(() => expect(page.getByText('The report is made')).toBeVisible());
    await press('Create one more');
    await expect(name).toHaveFocus();
    await expect(name).toHaveValue('');
  },
};

export const TheServerRefuses = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    const { page, press, answer } = start(canvasElement);
    const name = page.getByRole('textbox', { name: 'Name of the report (required)' });
    const refuse = page.getByRole('checkbox', { name: 'Test: the server does not answer' });
    await userEvent.type(name, 'Open orders');
    await userEvent.type(page.getByRole('textbox', { name: 'Work email (required)' }), address);
    await userEvent.click(refuse);
    await press('Create the report');
    answer();
    const again = await page.findByRole('button', { name: 'Send again' });
    await expect(name).toHaveValue('Open orders');
    await userEvent.click(refuse);
    await userEvent.click(again);
    await expect(page.getByRole('button', { name: 'Sending' })).toHaveFocus();
    answer();
    await waitFor(() => expect(page.getByText('The report is made')).toBeVisible());
  },
};

export const TheAgentFillsAField = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    const root = find(canvasElement, '[data-agent-field]');
    bindForms(canvasElement, { wait: 300 });
    const field = within(root);
    const title = field.getByRole('textbox', { name: 'Title of the report' });
    await userEvent.click(field.getByRole('button', { name: 'Write a title with agent-2' }));
    await expect(root.querySelector('[data-working]')).toContainElement(title);
    await waitFor(() => expect(title).toHaveValue('Open orders of all 14 stores'));
    await expect(root.querySelector('[data-working]')).toBeNull();
    await expect(field.getByText('Written by agent-2')).toBeVisible();
    await userEvent.type(title, ' in May');
    await expect(field.getByText('Written by agent-2')).not.toBeVisible();
  },
};

export const TheControlsForAChoice = {
  tags: ['!dev', 'visual-none'],
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    bindForms(canvasElement);
    const page = within(find(canvasElement, '#choices'));
    const boxes = within(page.getByRole('group', { name: 'Stores in the report' }));
    await userEvent.click(boxes.getByRole('checkbox', { name: 'West' }));
    await expect(boxes.getAllByRole('checkbox', { checked: true })).toHaveLength(3);
    const days = within(page.getByRole('radiogroup', { name: 'Day of the report' }));
    await userEvent.click(days.getByRole('radio', { name: 'Friday' }));
    await expect(days.getByRole('radio', { name: 'Monday' })).not.toBeChecked();
    await expect(page.getByRole('radio', { name: 'Only me' })).toBeChecked();
    const buttons = within(page.getByRole('group', { name: 'Columns of the table' }));
    const day = buttons.getByRole('button', { name: 'Day' });
    await userEvent.click(day);
    await expect(day).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(day);
    await expect(day).toHaveAttribute('aria-pressed', 'false');
  },
};
