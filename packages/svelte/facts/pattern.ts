import { readDocument } from './markdown.ts';
import { svelteWords } from './svelte-words.ts';
import { isInternal, plain } from './text.ts';

const SECTIONS = ['When to use it', 'Parts', 'How it works', 'Do', "Don't"];

const cleanLine = (line: string): string => {
  if (!line.startsWith('|')) {
    const [, mark = '', rest = ''] = /^(\s*(?:[-*]|\d+\.)\s+)?(.*)$/.exec(line) ?? [];
    const text = plain(rest);
    return text === '' && rest !== '' ? '' : `${mark}${text}`;
  }
  return line.split('|').map(plain).join(' | ').trim();
};

const cleanBody = (body: string): string =>
  body
    .split('\n')
    .map((line) => (line === '' ? line : cleanLine(line) || null))
    .filter((line) => line !== null)
    .join('\n');

export const patternTitle = (doc: string): string =>
  (/^# Pattern: (.+)$/m.exec(doc)?.[1] ?? '').replace(/^./, (first) => first.toUpperCase());

export const patternProblems = (name: string, doc: string): string[] => {
  const { description, sections } = readDocument(doc);
  const problems = SECTIONS.filter((title) => !sections.get(title)).map(
    (title) => `the section "${title}" is missing or empty`,
  );
  if (patternTitle(doc) === '') problems.push('the title does not start with "Pattern:"');
  if (description === '') problems.push('the front matter has no description');
  return problems.map((problem) => `${name}: ${problem}`);
};

export const patternPage = (doc: string, example: string): string => {
  const { intro, sections } = readDocument(svelteWords(doc));
  const page = [
    `# ${patternTitle(doc)}`,
    plain(intro.replace(/^Bottom line: ./, (start) => start.slice(-1).toUpperCase())),
    ...SECTIONS.flatMap((title) => [`## ${title}`, cleanBody(sections.get(title) ?? '')]),
    '## Example',
    `\`\`\`svelte\n${example.trim()}\n\`\`\``,
  ].join('\n\n');
  const leak = page.split('\n').find(isInternal);
  if (leak !== undefined) throw new Error(`pattern: an internal word is in "${leak}"`);
  return `${page}\n`;
};
