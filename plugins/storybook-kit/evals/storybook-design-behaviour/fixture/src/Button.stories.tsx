import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  component: Button,
  args: { label: 'Save the invoice' },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Danger: Story = { args: { label: 'Delete the invoice', tone: 'danger' } };

export const SmallDanger: Story = { args: { ...Danger.args, size: 'small' } };

export const AllSizes: Story = {
  render: (args) => (
    <>
      <Button {...args} size="medium" />
      <Button {...args} size="large" />
    </>
  ),
};
