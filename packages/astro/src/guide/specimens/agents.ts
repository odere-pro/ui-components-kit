import { inEachMode, inSection } from './specimen.ts';

const inCard = (card: string, column: number) =>
  `#agents > div:nth-child(4) > div${card} > div > div:nth-child(${String(column)})`;

const component = 'component' as const;

export const agents = inSection('agents', [
  { id: 'section-agents', drawnBy: 'page', part: 'Section', guide: '#agents' },
  {
    id: 'title-agents',
    drawnBy: component,
    part: 'Section',
    guide: '#agents > div:nth-child(1) > h2',
    story: '[data-specimen="title-agents"] > h2',
  },
  { id: 'intro-agents', drawnBy: 'page', part: 'Text', guide: '#agents > p' },
  { id: 'list-agents', drawnBy: 'page', part: 'List', guide: '#agents > ul' },
  ...inEachMode((mode, card) => {
    const [log, diff, task] = [1, 2, 3].map((column) => `${inCard(card, column)} > div`);
    const kickers = ['progress-log', 'inline-diff', 'task-card'].map((name, index) => ({
      id: `kicker-${name}-${mode}`,
      drawnBy: component,
      part: 'Kicker',
      guide: `${inCard(card, index + 1)} > p`,
    }));
    const inLog = `[data-specimen="progress-log-${mode}"]`;
    const inDiff = `[data-specimen="inline-diff-${mode}"]`;
    const inTask = `[data-specimen="task-card-${mode}"]`;
    return [
      ...kickers,
      { id: `progress-log-${mode}`, drawnBy: component, part: 'ProgressLog', guide: `${log}` },
      {
        id: `progress-log-summary-${mode}`,
        drawnBy: component,
        part: 'WorkSummary',
        guide: `${log} > div:nth-child(1)`,
      },
      ...['done', 'done-2', 'working'].map((name, index) => ({
        id: `progress-log-step-${name}-${mode}`,
        drawnBy: component,
        part: 'ProgressLog',
        guide: `${log} > div:nth-child(${String(index + 2)})`,
        story: `${inLog} .ui-progress-log > li:nth-child(${String(index + 1)})`,
      })),
      { id: `inline-diff-${mode}`, drawnBy: component, part: 'InlineDiff', guide: `${diff}` },
      {
        id: `inline-diff-file-${mode}`,
        drawnBy: component,
        part: 'InlineDiff',
        guide: `${diff} > div:nth-child(1) > span:nth-child(1)`,
        story: `${inDiff} > [data-ui-hunk] > div > p`,
      },
      ...['accept', 'reject'].map((name, index) => ({
        id: `inline-diff-${name}-${mode}`,
        drawnBy: component,
        part: 'Button',
        guide: `${diff} > div:nth-child(1) > span:nth-child(2) > span:nth-child(${String(index + 1)})`,
        story: `${inDiff} [data-value="${name}"]`,
      })),
      {
        id: `inline-diff-part-${mode}`,
        drawnBy: component,
        part: 'InlineDiff',
        guide: `${diff} > div:nth-child(2)`,
        story: `${inDiff} > [data-ui-hunk] > ol`,
      },
      ...['same', 'removed', 'added'].map((name, index) => ({
        id: `inline-diff-line-${name}-${mode}`,
        drawnBy: component,
        part: 'InlineDiff',
        guide: `${diff} > div:nth-child(2) > div:nth-child(${String(index + 1)})`,
        story: `${inDiff} li[data-change="${name}"]`,
      })),
      {
        id: `inline-diff-count-${mode}`,
        drawnBy: component,
        part: 'InlineDiff',
        guide: `${diff} > div:nth-child(3) > span:nth-child(1)`,
        story: `${inDiff} [data-ui-count]`,
      },
      {
        id: `inline-diff-accept-all-${mode}`,
        drawnBy: component,
        part: 'Button',
        guide: `${diff} > div:nth-child(3) > span:nth-child(2)`,
        story: `${inDiff} [data-value="acceptAll"]`,
      },
      { id: `task-card-${mode}`, drawnBy: component, part: 'TaskCard', guide: `${task}` },
      {
        id: `task-card-state-${mode}`,
        drawnBy: component,
        part: 'AgentState',
        guide: `${task} > div:nth-child(1) > span:nth-child(1)`,
        story: `${inTask} .ui-agent-state`,
      },
      {
        id: `task-card-age-${mode}`,
        drawnBy: component,
        part: 'TaskCard',
        guide: `${task} > div:nth-child(1) > span:nth-child(2)`,
        story: `${inTask} > header > span:last-child`,
      },
      {
        id: `task-card-title-${mode}`,
        drawnBy: component,
        part: 'TaskCard',
        guide: `${task} > p`,
        story: `${inTask} h3`,
      },
      ...['branch', 'size'].map((name, index) => ({
        id: `task-card-${name}-${mode}`,
        drawnBy: component,
        part: 'TaskCard',
        guide: `${task} > div:nth-child(3) > span:nth-child(${String(index + 1)})`,
        story: `${inTask} > dl > div:nth-child(${String(index + 1)}) > dd`,
      })),
      {
        id: `task-card-open-${mode}`,
        drawnBy: component,
        part: 'Button',
        guide: `${task} > div:nth-child(4) > span`,
        story: `${inTask} > .ui-button`,
      },
    ];
  }),
]);
