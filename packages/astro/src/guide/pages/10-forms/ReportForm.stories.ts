import { errorRetry } from '@odere-pro/ui-components-kit-core';
import { expect, spyOn, userEvent, waitFor, within } from 'storybook/test';
import { stopComponentScripts } from '../../../test/component-scripts.ts';
import ReportForm from './example/ReportForm.astro';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Guide/10 Forms/Example',
  component: ReportForm,
  tags: ['!dev', 'visual-none'],
};

export const TheCopiedFormSends = {
  play: async ({ canvasElement }: Play) => {
    stopComponentScripts();
    await customElements.whenDefined('report-form');
    const stop = errorRetry.bindErrorNotes(canvasElement);
    const sent: FormData[] = [];
    let answer = (): void => undefined;
    const server = spyOn(window, 'fetch').mockImplementation((_, init) => {
      sent.push(init?.body as FormData);
      return sent.length === 1
        ? Promise.reject(new TypeError('no network'))
        : new Promise((done) => {
            answer = () => done(new Response());
          });
    });
    const page = within(canvasElement);
    const name = page.getByRole('textbox', { name: 'Name of the report (required)' });
    await userEvent.click(page.getByRole('button', { name: 'Create the report' }));
    await expect(name).toHaveFocus();
    await expect(name).toBeInvalid();
    await expect(name).toHaveAccessibleDescription(/^Invalid\. Write a name.+The team sees/);
    await expect(server).not.toHaveBeenCalled();
    await userEvent.type(name, 'Open orders');
    await expect(name).toHaveAccessibleDescription(/^The team sees/);
    await userEvent.type(name, '{Enter}');
    const again = await page.findByRole('button', { name: 'Send again' });
    await expect(name).toHaveValue('Open orders');
    await userEvent.click(again);
    await expect(page.getByRole('button', { name: 'Create the report' })).toHaveFocus();
    answer();
    await waitFor(() => expect(page.getByText('The report is made')).toBeVisible());
    await expect([...(sent[1] ?? [])]).toEqual([
      ['report', 'Open orders'],
      ['day', 'monday'],
    ]);
    server.mockRestore();
    stop();
  },
};
