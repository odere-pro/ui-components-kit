import { expect, spyOn, userEvent, waitFor, within } from 'storybook/test';
import AgentChat from './example/AgentChat.astro';

type Play = { canvasElement: HTMLElement };

export default {
  title: 'Guide/09 Agents/Example',
  component: AgentChat,
  tags: ['!dev', 'visual-none'],
};

export const TheCopiedChatAnswers = {
  play: async ({ canvasElement }: Play) => {
    await customElements.whenDefined('agent-chat');
    let release: (answer: Response) => void = () => undefined;
    const server = spyOn(window, 'fetch').mockImplementation(
      () =>
        new Promise((done) => {
          release = done;
        }),
    );
    const page = within(canvasElement);
    await waitFor(() => expect(page.getByRole('button', { name: 'Send' })).toBeVisible());
    const field = page.getByRole('textbox', { name: 'Message to the agent' });
    const log = within(page.getByRole('log', { name: 'Chat with the agent' }));
    await userEvent.type(field, 'Count <b>open</b> orders{Enter}');
    await waitFor(() => expect(log.getByText('Count <b>open</b> orders')).toBeVisible());
    await expect(page.getByText('agent-2 writes a reply')).toBeVisible();
    await userEvent.type(field, 'One more{Enter}');
    await expect(field).toHaveValue('One more');
    await expect(server).toHaveBeenCalledTimes(1);
    release(new Response('38 orders are open.'));
    await waitFor(() => expect(log.getByText('38 orders are open.')).toBeVisible());
    await expect(page.queryByText('agent-2 writes a reply')).toBeNull();
    await userEvent.type(field, '{Enter}');
    release(new Response('', { status: 500 }));
    await waitFor(() => expect(page.getByText(/The agent did not answer/)).toBeVisible());
    server.mockRestore();
  },
};
