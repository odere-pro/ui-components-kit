import { optional, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';
import { emptyText } from './problems.ts';

export const modeSwitchProps = {
  dark: string(),
  light: string(),
  toDark: string(),
  toLight: string(),
  shortcut: optional(string()),
} satisfies Shape;

export type ModeSwitchProps = Infer<typeof modeSwitchProps>;

export const modeSwitchProblems = problemsOf(modeSwitchProps, (props) => {
  const problems = emptyText(props, ['dark', 'light', 'toDark', 'toLight']);
  const { shortcut } = props;
  if (shortcut !== undefined && (shortcut.trim().length !== 1 || [...shortcut].length !== 1))
    problems.push('shortcut: the shortcut is one character');
  return problems;
});
