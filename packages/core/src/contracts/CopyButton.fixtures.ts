import type { Fixtures } from './schema.ts';
import type { CopyButtonProps } from './CopyButton.types.ts';
import { stateLabels } from './agent/states.ts';

export const copyButtonFixtures = {
  default: {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text',
    errorLabel: stateLabels.error,
  },
  described: {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text',
    errorLabel: stateLabels.error,
    description: 'the check command',
  },
  labelHidden: {
    label: 'Copy',
    done: 'Copied',
    error: 'Select the text',
    errorLabel: stateLabels.error,
    labelHidden: true,
  },
  long: {
    label: 'Copy the command',
    done: 'The command is ready to paste',
    error: 'Select the text of the command and copy it with the keyboard',
    errorLabel: stateLabels.error,
  },
} satisfies Fixtures<CopyButtonProps>;
