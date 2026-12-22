import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chmodSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { check, readCases } from './skill-check.mjs';

const here = dirname(fileURLToPath(import.meta.url));

function put(root, path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

const skillMd = (name, extra = '') => `---
name: ${name}
description: "Do a thing. Use when asked to do the thing."
---

# ${name}

Run \`make check\`.${extra}

## References and examples

- [references/facts.md](references/facts.md)
- [templates/answer.md](templates/answer.md)
- [examples/good-answer.md](examples/good-answer.md)
- [examples/bad-answer.md](examples/bad-answer.md)
`;

const skillGrader = (name, limit) =>
  `---\ntype: tool_used\ntool: Skill\ninput_match: '"skill"\\s*:\\s*"(?:[\\w.-]+:)?${name}"'\n${limit}\n---\n`;

const agentGrader = (name) =>
  `---\ntype: tool_used\ntool: Agent\ninput_match: '"subagent_type"\\s*:\\s*"(?:[\\w.-]+:)?${name}"'\nmin: 1\n---\n`;

function promptCase(root, name, tags, graders) {
  put(
    root,
    `.claude/evals/${name}/prompt.md`,
    `---\nmax_turns: 6\nallowed_tools: [Read, Skill, Agent]\ntags: [${tags}]\nruns: 1\n---\n\nDo it.\n`,
  );
  graders.forEach((text, index) => put(root, `.claude/evals/${name}/graders/g${index}.md`, text));
}

function behaviourCase(root, name, tool, owner) {
  const input =
    tool === 'Skill'
      ? `'"skill"\\s*:\\s*"(?:[\\w.-]+:)?${owner}"'`
      : `'"subagent_type"\\s*:\\s*"(?:[\\w.-]+:)?${owner}"'`;
  put(
    root,
    `.claude/evals/${name}/case.yaml`,
    `schema_version: "1.0"\nname: ${name}\ntags: [behaviour]\nruns: 1\ncontext:\n  scaffold_script: scaffold.sh\nexecution:\n  max_turns: 10\n  allowed_tools: [Read, Skill, Agent]\n  prompt: >-\n    Do it.\ngraders:\n  - name: 'used'\n    type: 'tool_used'\n    tool: '${tool}'\n    input_match: ${input}\n    min: 1\n  - name: 'answer'\n    type: 'regex'\n    pattern: 'done'\n  - name: 'no-word'\n    type: 'regex'\n    target: 'files'\n    pattern: 'pill'\n    match: 'not_contains'\n`,
  );
  put(root, `.claude/evals/${name}/scaffold.sh`, '#!/usr/bin/env bash\ntrue\n');
  chmodSync(join(root, `.claude/evals/${name}/scaffold.sh`), 0o755);
}

function repo() {
  const root = mkdtempSync(join(tmpdir(), 'skill-check-'));
  put(root, 'Makefile', 'check:\n\ttrue\n');
  put(root, '.claude/skills/ds-a/SKILL.md', skillMd('ds-a'));
  for (const file of [
    'references/facts.md',
    'templates/answer.md',
    'examples/good-answer.md',
    'examples/bad-answer.md',
  ])
    put(root, `.claude/skills/ds-a/${file}`, '# Page\n');
  promptCase(root, 'ds-a-trigger', 'trigger', [skillGrader('ds-a', 'min: 1')]);
  promptCase(root, 'ds-a-no-trigger', 'no-trigger', [skillGrader('ds-a', 'min: 0\nmax: 0')]);
  behaviourCase(root, 'ds-a-behaviour', 'Skill', 'ds-a');
  put(
    root,
    '.claude/agents/ds-b.md',
    '---\nname: ds-b\ndescription: "Reviews a thing. Use after a change."\ntools: Read, Grep\n---\n\nYou review.\n',
  );
  promptCase(root, 'ds-b-trigger', 'trigger', [agentGrader('ds-b')]);
  behaviourCase(root, 'ds-b-behaviour', 'Agent', 'ds-b');
  return root;
}

test('SK-0 a skill and an agent at the standard give no problem', () => {
  assert.deepEqual(check(repo()).problems, []);
});

test('SK-1 the front matter of a skill needs its folder name and a quoted description with Use when', () => {
  const root = repo();
  put(
    root,
    '.claude/skills/ds-a/SKILL.md',
    skillMd('ds-a')
      .replace('name: ds-a', 'name: ds-z')
      .replace('"Do a thing. Use when asked to do the thing."', 'Do a thing'),
  );
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-a: SK-1 name ds-z is not the folder name/);
  assert.match(problems, /ds-a: SK-1 description needs double quotes and the words "Use when"/);
});

test('SK-2 a skill needs a reference, a template, a good example and a bad example', () => {
  const root = repo();
  rmSync(join(root, '.claude/skills/ds-a/templates'), { recursive: true });
  rmSync(join(root, '.claude/skills/ds-a/examples/bad-answer.md'));
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-a: SK-2 templates\/ has no Markdown file/);
  assert.match(problems, /ds-a: SK-2 examples\/ has no bad-\*\.md file/);
});

test('SK-3 SKILL.md links each file of references, templates and examples', () => {
  const root = repo();
  put(root, '.claude/skills/ds-a/references/more.md', '# More\n');
  assert.match(
    check(root).problems.join('\n'),
    /ds-a: SK-3 SKILL\.md does not link references\/more\.md/,
  );
});

test('SK-4 a skill needs a trigger case, a no-trigger case and a behaviour case', () => {
  const root = repo();
  rmSync(join(root, '.claude/evals/ds-a-no-trigger'), { recursive: true });
  rmSync(join(root, '.claude/evals/ds-a-behaviour'), { recursive: true });
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-a: SK-4 no no-trigger case/);
  assert.match(problems, /ds-a: SK-4 no behaviour case/);
  assert.doesNotMatch(problems, /ds-a: SK-4 no trigger case/);
});

test('SK-5 an agent needs its name, a description, tools, a trigger case and a behaviour case', () => {
  const root = repo();
  put(
    root,
    '.claude/agents/ds-c.md',
    '---\nname: ds-x\ndescription: "Checks."\n---\n\nYou check.\n',
  );
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-c: SK-5 name ds-x is not the file name/);
  assert.match(problems, /ds-c: SK-5 no tools/);
  assert.match(problems, /ds-c: SK-5 description needs the word "Use"/);
  assert.match(problems, /ds-c: SK-5 no trigger case/);
  assert.match(problems, /ds-c: SK-5 no behaviour case/);
});

test('SK-6 a case needs tags, graders of a known type, patterns that compile and a scaffold that runs', () => {
  const root = repo();
  promptCase(root, 'ds-a-odd', '', [
    '---\ntype: guess\n---\n',
    "---\ntype: regex\npattern: '(open'\nmatch: 'some'\n---\n",
  ]);
  put(
    root,
    '.claude/evals/ds-a-lost/case.yaml',
    'name: ds-a-lost\ntags: [behaviour]\ncontext:\n  scaffold_script: scaffold.sh\ngraders:\n  - name: x\n    type: regex\n    pattern: a\n',
  );
  put(root, '.claude/evals/ds-a-empty/prompt.md', '---\ntags: [trigger]\n---\n\nDo it.\n');
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-a-odd: SK-6 no tags/);
  assert.match(problems, /ds-a-odd: SK-6 grader type guess is not known/);
  assert.match(problems, /ds-a-odd: SK-6 pattern does not compile/);
  assert.match(problems, /ds-a-odd: SK-6 match must be not_contains or count:N/);
  assert.match(problems, /ds-a-lost: SK-6 scaffold scaffold\.sh is missing or cannot run/);
  assert.match(problems, /ds-a-empty: SK-6 no grader/);
});

test('SK-7 a make target that a skill or an agent names exists', () => {
  const root = repo();
  put(root, '.claude/skills/ds-a/SKILL.md', skillMd('ds-a', ' Then run `make nothing-here`.'));
  put(root, 'mk/more.mk', 'more:\n\ttrue\n');
  put(
    root,
    'mk/help.mk',
    'GROUPS := docs\nCMDS_docs := vocab\nDEFAULT_docs := vocab\ndocs.vocab:\n\ttrue\n',
  );
  put(
    root,
    '.claude/skills/ds-b/SKILL.md',
    skillMd('ds-b', ' Run `make docs vocab`, then `make docs nope`.'),
  );
  const problems = check(root).problems.join('\n');
  assert.match(problems, /ds-a: SK-7 make nothing-here is not a target/);
  assert.doesNotMatch(problems, /make check is not a target/);
  assert.doesNotMatch(problems, /make docs vocab is not a target/);
  assert.match(problems, /ds-b: SK-7 make docs nope is not a target/);
});

test('SK-8 readCases reads the tags and the graders of both case forms', () => {
  const cases = readCases(repo());
  const trigger = cases.find((item) => item.name === 'ds-a-trigger');
  const behaviour = cases.find((item) => item.name === 'ds-b-behaviour');
  assert.deepEqual(trigger.tags, ['trigger']);
  assert.equal(trigger.graders[0].tool, 'Skill');
  assert.deepEqual(behaviour.tags, ['behaviour']);
  assert.equal(behaviour.graders.length, 3);
  assert.equal(behaviour.graders[2].match, 'not_contains');
});

test('SK-9 the command prints each problem and exits 1, and exits 0 at the standard', () => {
  const root = repo();
  const run = () =>
    spawnSync(process.execPath, [join(here, 'skill-check.mjs'), '--root', root], {
      encoding: 'utf8',
    });
  const ok = run();
  assert.equal(ok.status, 0);
  assert.match(ok.stdout, /skill-check: 1 skills, 1 agents, 5 cases, ok/);
  rmSync(join(root, '.claude/evals/ds-b-trigger'), { recursive: true });
  const bad = run();
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /ds-b: SK-5 no trigger case/);
});

test('SK-9 the repo skills and agents are at the standard', () => {
  const result = check(join(here, '..'));
  assert.deepEqual(result.problems, []);
});

test('SK-6 each path of a repo-files list exists, and the results folder is not a case', () => {
  const root = repo();
  put(root, 'docs/real.md', '# Real\n');
  put(root, '.claude/evals/ds-a-behaviour/repo-files', 'docs/real.md\ndocs/gone.md\n');
  put(root, '.claude/evals/results/run.json', '{}');
  const result = check(root);
  assert.deepEqual(result.problems, [
    'ds-a-behaviour: SK-6 repo-files names docs/gone.md, which does not exist',
  ]);
  assert.equal(result.cases, 5);
});

test('SK-6 a grader that forbids a tool needs a case that allows the tool', () => {
  const root = repo();
  promptCase(root, 'ds-a-quiet', 'behaviour', [
    skillGrader('ds-a', 'min: 1'),
    "---\ntype: tool_used\ntool: Edit\ninput_match: '.'\nmin: 0\nmax: 0\n---\n",
  ]);
  assert.deepEqual(check(root).problems, [
    'ds-a-quiet: SK-6 grader forbids Edit, which the case does not allow',
  ]);
});
