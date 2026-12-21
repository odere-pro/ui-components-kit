import Button from '../components/Button/Button.astro';

export default {
  title: 'A11y fault/Any mode',
  component: Button,
};

export const ButtonWithNoName = {
  args: { label: '' },
};
