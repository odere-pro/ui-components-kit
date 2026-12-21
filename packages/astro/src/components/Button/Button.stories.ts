import Button from './Button.astro';

export default {
  title: 'Components/Button',
  component: Button,
};

export const Primary = {
  args: { label: 'Save', variant: 'primary' },
};

export const Secondary = {
  args: { label: 'Cancel', variant: 'secondary' },
};
