import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { LIBRARIES, type LibraryName } from '../libraries.ts';
import { markKey, type Marks, type NewMark } from '../story.ts';

const isLibrary = (name: unknown): name is LibraryName =>
  LIBRARIES.some((library) => library.name === name);

const parse = (text: string): Partial<Record<keyof NewMark, unknown>> => {
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === 'object' && value !== null ? value : {};
  } catch {
    return {};
  }
};

export const readMark = (text: string): NewMark | undefined => {
  const { id, libraries, mark, note } = parse(text);
  if (typeof id !== 'string' || !/^[\w-]+$/.test(id)) return undefined;
  if (!Array.isArray(libraries) || libraries.length === 0 || !libraries.every(isLibrary))
    return undefined;
  return {
    id,
    libraries,
    ...(mark === 'good' || mark === 'fault' ? { mark } : {}),
    ...(typeof note === 'string' && note.trim() !== '' ? { note: note.trim() } : {}),
  };
};

export const marksIn = (file: string) => {
  let last: Promise<unknown> = Promise.resolve();

  const read = async (): Promise<Marks> => {
    try {
      return JSON.parse(await readFile(file, 'utf8')) as Marks;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
      throw error;
    }
  };

  const write = async ({ id, libraries, ...mark }: NewMark): Promise<Marks> => {
    const marks = await read();
    const own = { ...marks[id] };
    const key = markKey(libraries);
    if (Object.keys(mark).length === 0) delete own[key];
    else own[key] = mark;
    if (Object.keys(own).length === 0) delete marks[id];
    else marks[id] = own;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(`${file}.new`, `${JSON.stringify(marks, null, 2)}\n`);
    await rename(`${file}.new`, file);
    return marks;
  };

  return {
    read,
    save: (mark: NewMark): Promise<Marks> => {
      const next = last.then(() => write(mark));
      last = next.catch(() => undefined);
      return next;
    },
  };
};
