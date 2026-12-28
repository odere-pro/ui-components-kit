import { defineContract, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

const texts = {
  label: 'Copy',
  done: 'Copied',
  error: 'Select the text',
  errorLabel: 'Error',
};

export const inlineCommand = defineContract({
  name: 'InlineCommand',
  group: 'component',
  props: {
    command: string(),
    label: string(),
    done: string(),
    error: string(),
    errorLabel: string(),
  },
  fixtures: {
    default: { command: 'make check', ...texts },
    long: { command: 'make test visual STORY=components-button', ...texts },
  },
});

export type InlineCommandProps = PropsOf<typeof inlineCommand>;

export const inlineCommandProblems = problemsOf(inlineCommand.props, ({ command }) =>
  command.trim() !== '' && /[\r\n]/.test(command) ? ['command: the text has a line break'] : [],
);
