import type { LibraryName } from './libraries.ts';

export type Story = {
  id: string;
  title: string;
  name: string;
  plays: boolean;
  libraries: LibraryName[];
};

export type Mark = { mark?: 'good' | 'fault'; note?: string };

export type Marks = Record<string, Record<string, Mark>>;

export type Data = { built: LibraryName[]; stories: Story[]; marks: Marks };

export type NewMark = Mark & { id: string; libraries: LibraryName[] };

export const markKey = (libraries: readonly LibraryName[]): string =>
  [...libraries].sort().join(' ');
