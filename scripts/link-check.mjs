import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINK = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;
const HEADING = /^ {0,3}#{1,6}[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/;
const UNDERLINE = /^ {0,3}(?:=+|-+)[ \t]*$/;
const PARAGRAPH = /^ {0,3}(?![-*+>|#][ \t]|\|)\S/;
const FRONT_MATTER = /^---\n[\s\S]*?\n---(?:\n|$)/;
const CODE = /(?<!`)(`+)(?!`)(.*?)(?<!`)\1(?!`)/g;
const OWN_ANCHOR = /<[a-z][^>]*?\s(?:id|name)="([^"]+)"/gi;

function textLines(text) {
  const lines = [];
  let fence = null;
  for (const line of text.split('\n')) {
    const [, marks, rest] = FENCE.exec(line) ?? [];
    if (fence) {
      if (marks?.startsWith(fence) && rest.trim() === '') fence = null;
      continue;
    }
    if (marks) fence = marks;
    lines.push(marks ? '' : line);
  }
  return lines;
}

const withoutCode = (line) => line.replace(CODE, '');

export function extractLinks(text) {
  return textLines(text).flatMap((line) =>
    [...withoutCode(line).matchAll(LINK)].map((match) => match[1]),
  );
}

function headingsOf(lines) {
  return lines.flatMap((line, index) => {
    const heading = HEADING.exec(line);
    if (heading) return [heading[1]];
    const next = lines[index + 1] ?? '';
    return PARAGRAPH.test(line) && UNDERLINE.test(next) ? [line.trim()] : [];
  });
}

function plainText(text) {
  return text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])/gu, '');
}

function slugOf(heading) {
  return heading
    .split(CODE)
    .map((part, index) => (index % 3 === 0 ? plainText(part) : part))
    .join('')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replaceAll(' ', '-');
}

export function anchorsOf(text) {
  const lines = textLines(text.replace(FRONT_MATTER, ''));
  const anchors = new Set();
  for (const slug of headingsOf(lines).map(slugOf)) {
    let anchor = slug;
    for (let count = 1; anchors.has(anchor); count += 1) anchor = `${slug}-${count}`;
    anchors.add(anchor);
  }
  for (const line of lines)
    for (const match of withoutCode(line).matchAll(OWN_ANCHOR)) anchors.add(match[1]);
  return anchors;
}

const isLocal = (target) => !/^[a-z][a-z0-9+.-]*:/i.test(target) && !target.startsWith('//');

function hasAnchor(target, anchor) {
  const file = statSync(target).isDirectory() ? join(target, 'README.md') : target;
  if (!file.endsWith('.md')) return true;
  return existsSync(file) && anchorsOf(readFileSync(file, 'utf8')).has(anchor);
}

export function checkFile(file) {
  return extractLinks(readFileSync(file, 'utf8')).filter((link) => {
    if (!isLocal(link)) return false;
    const [address, anchor = ''] = link.split('#');
    const path = decodeURI(address.split('?')[0]);
    const target = path === '' ? file : resolve(dirname(file), path);
    if (!existsSync(target)) return true;
    return anchor !== '' && !hasAnchor(target, decodeURIComponent(anchor));
  });
}

function main(files) {
  let broken = 0;
  for (const file of files) {
    for (const link of checkFile(file)) {
      console.error(`${file}: broken link ${link}`);
      broken += 1;
    }
  }
  return broken === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
