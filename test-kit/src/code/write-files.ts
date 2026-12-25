import type { CodeFile } from './types.ts';

const END = 'END_OF_THE_FILE';

export const folderOf = (name: string): string =>
  `src/${name.replace(/(?<=[A-Za-z0-9])(?=[A-Z][a-z])|(?<=[a-z0-9])(?=[A-Z])/g, '-').toLowerCase()}`;

export const writeFilesCommand = (folder: string, files: readonly CodeFile[]): string =>
  [
    `mkdir -p ${folder}`,
    ...files.map(
      ({ name, code }) => `cat > ${folder}/${name} <<'${END}'\n${code.trimEnd()}\n${END}`,
    ),
  ].join('\n');
