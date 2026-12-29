export type Piece = readonly [text: string, mark?: 'comment' | 'name' | 'string' | 'option'];

export type Code = {
  language: string;
  description: string;
  pieces: readonly Piece[];
};

export const copyTexts = {
  label: 'Copy',
  done: 'Copied',
  error: 'Select the text',
  errorLabel: 'Error',
};

export const textOf = ({ pieces }: Code): string => pieces.map(([text]) => text).join('');
