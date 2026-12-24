import { posix } from 'node:path';
import { otherNames, subgroups } from '../../.storybook/groups.ts';

export type Sources = Readonly<Record<string, string>>;

const PART_FILE = /^components\/(\w+)\/\1\.svelte$/;
const PART_IMPORT = /^\s*import \w+ from '(\.[^']+\.svelte)';/gm;
const TITLE = /^export default \{\s*title: '([^']+)'/m;
const NOT_VISIBLE = 'VisuallyHidden';

const fileOf = (name: string) => `components/${name}/${name}.svelte`;

export const titleOf = (source = ''): string | undefined => TITLE.exec(source)?.[1];

export const visiblePartsOf = (
  file: string,
  sources: Sources,
  seen: Set<string> = new Set([file]),
): string[] => {
  const source = sources[file];
  if (source === undefined) throw new Error(`${file} is imported, and it does not exist`);
  return [...source.matchAll(PART_IMPORT)].flatMap(([, path = '']) => {
    const target = posix.join(posix.dirname(file), path);
    if (seen.has(target)) return [];
    seen.add(target);
    const name = PART_FILE.exec(target)?.[1];
    if (name === undefined) return visiblePartsOf(target, sources, seen);
    return name === NOT_VISIBLE ? [] : [name];
  });
};

export const shownNames = (name: string): readonly string[] =>
  otherNames[name]?.map((other) => `${name} (${other})`) ?? [name];

type Group = keyof typeof subgroups | 'Layouts' | 'Examples';
type Place = { reason: string; group: Group; name?: string };

const placeOf = (storyFile: string, sources: Sources, layouts: readonly string[]): Place => {
  if (storyFile.startsWith('screens/'))
    return { reason: 'A file of src/screens/ is a whole screen', group: 'Examples' };
  const name = /^components\/(\w+)\//.exec(storyFile)?.[1] ?? '';
  if (sources[fileOf(name)] === undefined)
    return {
      reason: 'The folder of the story has no component, so the story is an example composition',
      group: 'Compositions',
    };
  if (layouts.includes(name)) return { reason: `${name} is a layout`, group: 'Layouts', name };
  const parts = visiblePartsOf(fileOf(name), sources);
  return parts.length > 0
    ? {
        reason: `${name} renders ${parts.join(', ')}, so it is a composition`,
        group: 'Compositions',
        name,
      }
    : {
        reason: `${name} renders no other visible part, so it is a component`,
        group: 'Components',
        name,
      };
};

export const groupProblem = (
  storyFile: string,
  sources: Sources,
  layouts: readonly string[],
): string | undefined => {
  const title = titleOf(sources[storyFile]);
  if (title === undefined)
    return `${storyFile}: found no title. Start the file export with "export default { title: '...'"`;
  const { reason, group, name: part = '<Name>' } = placeOf(storyFile, sources, layouts);
  const names = shownNames(part);
  const noSubgroup = group === 'Layouts' || group === 'Examples';
  const start = noSubgroup ? [group] : [group, '<Subgroup>'];
  const [top, ...rest] = title.split('/');
  const named = rest[start.length - 1];
  const fits = top === group && named !== undefined && (part === '<Name>' || names.includes(named));
  if (!fits)
    return `${storyFile}: the title '${title}' is not in the group of its level. ${reason}. Use the title ${names.map((name) => `'${[...start, name].join('/')}'`).join(' or ')}, and do not change the id`;
  if (noSubgroup) return undefined;
  const known: readonly string[] = subgroups[group];
  if (known.includes(rest[0] ?? '')) return undefined;
  return `${storyFile}: '${rest[0] ?? ''}' is not a subgroup of ${group}. Use 1 of ${known.join(', ')}, or add the new subgroup to .storybook/groups.ts`;
};
