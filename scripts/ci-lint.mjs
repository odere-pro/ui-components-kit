import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createLinter } from 'actionlint';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = '.github/workflows';

export const workflowFiles = (root = ROOT) =>
  existsSync(`${root}/${DIR}`)
    ? readdirSync(`${root}/${DIR}`)
        .filter((name) => /\.ya?ml$/.test(name))
        .sort()
        .map((name) => `${DIR}/${name}`)
    : [];

export const lintWorkflow = async (text, path) => (await createLinter())(text, path);

const main = async () => {
  const files = workflowFiles();
  let count = 0;
  for (const file of files) {
    for (const finding of await lintWorkflow(readFileSync(`${ROOT}/${file}`, 'utf8'), file)) {
      count += 1;
      console.error(
        `${file}:${finding.line}:${finding.column} ${finding.kind}: ${finding.message}`,
      );
    }
  }
  console.log(`ci-lint: ${files.length} workflow(s), ${count} finding(s)`);
  return count === 0 ? 0 : 1;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(await main());
