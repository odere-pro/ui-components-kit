import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LINK = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;

export function extractLinks(text) {
  const links = [];
  let fenced = false;
  for (const line of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const bare = line.replace(/`[^`]*`/g, '');
    for (const match of bare.matchAll(LINK)) links.push(match[1]);
  }
  return links;
}

function isLocal(target) {
  return (
    !/^[a-z][a-z0-9+.-]*:/i.test(target) && !target.startsWith('#') && !target.startsWith('//')
  );
}

export function checkFile(file) {
  const base = dirname(file);
  const missing = [];
  for (const link of extractLinks(readFileSync(file, 'utf8'))) {
    if (!isLocal(link)) continue;
    const path = decodeURI(link.split('#')[0].split('?')[0]);
    if (path === '') continue;
    if (!existsSync(resolve(base, path))) missing.push(link);
  }
  return missing;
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
