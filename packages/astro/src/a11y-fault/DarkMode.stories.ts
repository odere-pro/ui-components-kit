import ContrastProbe from './ContrastProbe.astro';

export default {
  title: 'A11y fault/Dark mode',
  component: ContrastProbe,
};

export const LowContrastInDark = {
  args: { text: 'This text has low contrast in the dark mode only.' },
};
