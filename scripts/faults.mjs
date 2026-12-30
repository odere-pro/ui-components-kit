import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { faults as all } from './faults-data.mjs';
import { LAYERS, changedStories, openLab } from './faults-layers.mjs';
import { clearGitEnv } from './git-env.mjs';

const DOCKER = 'image';
const GUIDE_PAGE = /^guide-/;

export function select(list, wanted) {
  const names = (wanted ?? '').split(',').flatMap((name) => name.trim() || []);
  if (names.length === 0) return list.filter(({ layer }) => layer !== DOCKER);
  const unknown = names.filter(
    (name) => !list.some(({ id, layer }) => name === id || name === layer),
  );
  if (unknown.length > 0) throw new Error(`no fault or layer "${unknown.join(', ')}"`);
  return list.filter(({ id, layer }) => names.includes(id) || names.includes(layer));
}

export const stale = (root, list) =>
  list
    .filter(({ file, find }) => readFileSync(join(root, file), 'utf8').split(find).length !== 2)
    .map(({ id, file }) => `${id}: its text is not in ${file} exactly 1 time. Correct the fault`);

export function judge({ total, failed }) {
  if (total === 0) return 'broken';
  return failed > 0 ? 'caught' : 'missed';
}

const isOf = (name, { on }) => name.toLowerCase().includes(on);
const isIn = (name, { also = [] }) => also.some((example) => name.includes(example));

export function judgeImages(list, images, broken = []) {
  const results = list.map((fault) => {
    const changed = images.filter((name) => isOf(name, fault)).length;
    const stopped = broken.filter((story) => isOf(story, fault)).length;
    if (stopped > 0)
      return { fault, verdict: 'broken', detail: `${stopped} stories fail before their image` };
    return {
      fault,
      verdict: changed > 0 ? 'caught' : 'missed',
      detail: `${changed} images differ`,
    };
  });
  const isOther = (name) => !list.some((fault) => isOf(name, fault));
  return {
    results,
    other: [
      ...images.filter(
        (name) =>
          !GUIDE_PAGE.test(name) && isOther(name) && !list.some((fault) => isIn(name, fault)),
      ),
      ...broken.filter(isOther),
    ],
  };
}

const NOTES = {
  missed: 'No test failed. Add a test that sees this fault',
  broken: 'This proves nothing. The fault breaks the build, the setup or the story',
};

function print({ fault, verdict, detail }) {
  console.log(
    `${verdict.padEnd(7)} ${fault.layer.padEnd(6)} ${fault.id}: ${fault.fault} (${detail})`,
  );
  if (NOTES[verdict]) console.log(`        ${NOTES[verdict]}`);
  return verdict === 'caught' ? 0 : 1;
}

async function checkClean(lab, list) {
  const problems = [];
  for (const layer of new Set(list.map((fault) => fault.layer))) {
    const filters = list.filter((fault) => fault.layer === layer).flatMap(({ on }) => on ?? []);
    const { total, failed, output } = await lab.test(layer, [...new Set(filters)]);
    if (total === 0 || failed > 0)
      problems.push(
        `${layer}: ${failed} of ${total} tests fail with no fault\n${output.slice(-2000)}`,
      );
  }
  return problems;
}

export async function checkFaults(lab, list) {
  const problems = await checkClean(lab, list);
  for (const problem of problems) console.error(`faults: ${problem}`);
  if (problems.length > 0) return 1;
  let bad = 0;
  for (const fault of list) {
    const result = await lab.inject(fault);
    const verdict = judge(result);
    bad += print({ fault, verdict, detail: `${result.failed} of ${result.total} tests fail` });
    if (verdict === 'broken') console.log(result.output.slice(-1000));
  }
  return bad;
}

async function checkImages(lab, list) {
  const { images, broken, output } = await changedStories(lab.work, list);
  const { results, other } = judgeImages(list, images, broken);
  const bad = results.map(print).filter((code) => code === 1).length;
  if (bad > 0) console.error(output.slice(-2000));
  if (other.length > 0)
    console.error(`faults: other stories change or fail too: ${other.join(', ')}`);
  return bad + other.length;
}

export function groups(list) {
  const kind = ({ layer }) => {
    if ([DOCKER, 'page'].includes(layer)) return layer;
    return layer.startsWith('svelte-') ? 'svelte' : 'suite';
  };
  return Object.values(Object.groupBy(list, kind));
}

async function checkGroup(root, list) {
  const lab = await openLab(root);
  try {
    return await (list[0].layer === DOCKER ? checkImages : checkFaults)(lab, list);
  } finally {
    lab.close();
  }
}

async function main(root, wanted) {
  let list;
  try {
    list = select(all, wanted);
  } catch (error) {
    console.error(`faults: ${error.message}. Layers: ${LAYERS.join(', ')}`);
    return 2;
  }
  const old = stale(root, list);
  for (const problem of old) console.error(`faults: ${problem}`);
  if (old.length > 0) return 1;
  const problems = await Promise.all(groups(list).map((group) => checkGroup(root, group)));
  const bad = problems.reduce((sum, count) => sum + count, 0);
  console.log(`faults: ${list.length} faults, ${bad} problems`);
  if (!wanted) console.log('faults: the image faults need Docker: make test faults FAULTS=image');
  return bad === 0 ? 0 : 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  clearGitEnv();
  process.exit(await main(process.cwd(), process.env.FAULTS));
}
