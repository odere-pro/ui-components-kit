import type { Fixtures } from './schema.ts';
import type { CopyButtonProps } from './CopyButton.types.ts';

export const copyButtonFixtures = {
  default: { label: 'Copy', done: 'Copied', fallback: 'Select the text' },
  long: {
    label: 'Copy the command',
    done: 'The command is ready to paste',
    fallback: 'Select the text of the command and copy it with the keyboard',
  },
} satisfies Fixtures<CopyButtonProps>;
