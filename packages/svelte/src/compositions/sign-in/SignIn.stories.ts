import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { answerAfter } from '../shared/fake-server.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import SignIn from './SignIn.svelte';
import { LEAST_LENGTH, signIn } from './sign-in.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, signIn(answerAfter(0)));
  return within(canvas);
};

const fill = async (canvas: HTMLElement, length: number) => {
  await userEvent.type(within(canvas).getByLabelText('Store number (required)'), '14');
  await userEvent.type(
    within(canvas).getByLabelText('Password (required)'),
    `${'a'.repeat(length)}{Enter}`,
  );
};

export default {
  title: 'Compositions/Forms/Examples/Sign in',
  id: 'components-sign-in',
  component: SignIn,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await expect(canvas.queryByRole('article', { name: 'You are signed in' })).toBeNull();
    await expect(canvas.getByRole('button', { name: 'Sign in' })).toBeVisible();
    await expect(canvas.getByText(/do not go together/)).not.toBeVisible();
    await expect(canvas.getByRole('alert')).toBeInTheDocument();
    await expect(
      gapBetween(firstOf(canvasElement, 'header'), firstOf(canvasElement, '.ui-field')),
    ).toBe(13);
  },
};

export const Invalid = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Sign in' }));
    const store = canvas.getByLabelText('Store number (required)');
    await expect(store).toHaveFocus();
    await expect(store).toHaveAccessibleDescription(
      'Invalid. Write the number of the store. The number on the door sign, such as 14',
    );
    await expect(canvas.getByLabelText('Password (required)')).toBeInvalid();
  },
};

export const WrongPassword = {
  tags: ['visual-narrow'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await fill(canvasElement, LEAST_LENGTH - 1);
    await waitFor(() => expect(canvas.getByText(/do not go together/)).toBeVisible());
    await expect(canvas.getByRole('alert')).toHaveTextContent('Error. The store number');
    const password = canvas.getByLabelText('Password (required)');
    await expect(password).toHaveFocus();
    await expect(password).toHaveValue('');
    await expect(canvas.getByLabelText('Store number (required)')).toHaveValue('14');
  },
};

export const SignedIn = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await fill(canvasElement, LEAST_LENGTH);
    await waitFor(() =>
      expect(canvas.getByRole('heading', { name: 'You are signed in' })).toHaveFocus(),
    );
    await expect(canvas.queryByRole('button', { name: 'Sign in' })).toBeNull();
  },
};

export const SignedOut = {
  tags: ['visual-none'],
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await fill(canvasElement, LEAST_LENGTH);
    await userEvent.click(await canvas.findByRole('button', { name: 'Sign out' }));
    await expect(canvas.getByRole('heading', { name: 'Sign in' })).toHaveFocus();
    await expect(canvas.getByLabelText('Store number (required)')).toHaveValue('');
  },
};
