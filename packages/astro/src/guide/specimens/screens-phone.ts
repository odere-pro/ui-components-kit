import { workParts } from './screens-work.ts';

const states = ['working', 'waiting', 'error', 'done'];

export const screenPhone = (mode: 'dark' | 'light') => {
  const id = (name: string) => `phone-${name}-${mode}`;
  const phone = `#screens > div:nth-child(8) > .${mode === 'dark' ? 'dk' : 'lt'} > div`;
  const sessions = `[data-specimen="${id('sessions')}"]`;
  const title = `${phone} > div:nth-child(1) > div:nth-child(2)`;
  const words = `${title} > div:nth-child(2)`;
  const titleStory = `[data-specimen="${id('title')}"]`;
  const rows = `${phone} > div:nth-child(3)`;
  return [
    { id: `phone-${mode}`, drawnBy: 'page' as const, part: 'Frame', guide: phone },
    {
      id: id('top-bar'),
      drawnBy: 'component' as const,
      part: 'AppNav',
      guide: `${phone} > div:nth-child(1) > div:nth-child(1)`,
      story: `[data-specimen="phone-${mode}"] aside[data-slot="left"]`,
    },
    { id: id('title'), drawnBy: 'component' as const, part: 'PageTitle', guide: title },
    {
      id: id('mesh'),
      drawnBy: 'component' as const,
      part: 'PageTitle',
      guide: `${title} > div:nth-child(1)`,
      story: `${titleStory} > [data-part="mesh"]`,
    },
    {
      id: id('kicker'),
      drawnBy: 'component' as const,
      part: 'Kicker',
      guide: `${words} > p:nth-child(1)`,
    },
    {
      id: id('display'),
      drawnBy: 'component' as const,
      part: 'PageTitle',
      guide: `${words} > p:nth-child(2)`,
      story: `${titleStory} > h1`,
    },
    {
      id: id('lead'),
      drawnBy: 'component' as const,
      part: 'Lead',
      guide: `${words} > p:nth-child(3)`,
      story: `${titleStory} > .ui-lead`,
    },
    {
      id: id('new-run'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${words} > div > span:nth-child(1)`,
    },
    {
      id: id('export'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${words} > div > span:nth-child(2)`,
    },
    {
      id: id('stat-tiles'),
      drawnBy: 'component' as const,
      part: 'StatTiles',
      guide: `${phone} > div:nth-child(2)`,
    },
    { id: id('sessions'), drawnBy: 'component' as const, part: 'DataTable', guide: rows },
    {
      id: id('sessions-row'),
      drawnBy: 'component' as const,
      part: 'DataTable',
      guide: `${rows} > div:nth-child(4)`,
      story: `${sessions} tbody tr:nth-child(2)`,
    },
    ...states.map((name, index) => ({
      id: id(`state-${name}`),
      drawnBy: 'component' as const,
      part: 'AgentState',
      guide: `${rows} > div:nth-child(${String(index + 3)}) > span:nth-child(2)`,
      story: `${sessions} tbody tr:nth-child(${String(index + 1)}) .ui-agent-state`,
    })),
    {
      id: id('error-note'),
      drawnBy: 'component' as const,
      part: 'ErrorNote',
      guide: `${phone} > div:nth-child(4)`,
    },
    {
      id: id('open-log'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${phone} > div:nth-child(4) .bsec`,
      story: `[data-specimen="${id('error-note')}"] button`,
    },
    ...workParts('phone', mode, `${phone} > div:nth-child(5)`),
  ];
};
