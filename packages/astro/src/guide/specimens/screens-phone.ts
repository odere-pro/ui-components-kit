import { workParts } from './screens-work.ts';

const states = ['working', 'waiting', 'error', 'done'];

export const screenPhone = (mode: 'dark' | 'light') => {
  const id = (name: string) => `phone-${name}-${mode}`;
  const phone = `#screens > div:nth-child(8) > .${mode === 'dark' ? 'dk' : 'lt'} > div`;
  const sessions = `[data-specimen="${id('sessions')}"]`;
  const title = `${phone} > div:nth-child(1) > div:nth-child(2)`;
  const words = `${title} > div:nth-child(2)`;
  const rows = `${phone} > div:nth-child(3)`;
  return [
    { id: `phone-${mode}`, drawnBy: 'page' as const, part: 'Frame', guide: phone },
    {
      id: id('top-bar'),
      drawnBy: 'component' as const,
      part: 'Frame',
      guide: `${phone} > div:nth-child(1) > div:nth-child(1)`,
      story: `[data-specimen="phone-${mode}"] aside[data-slot="left"]`,
    },
    { id: id('title'), drawnBy: 'page' as const, part: 'Page title over the mesh', guide: title },
    {
      id: id('mesh'),
      drawnBy: 'missing' as const,
      part: 'Page mesh',
      guide: `${title} > div:nth-child(1)`,
    },
    {
      id: id('kicker'),
      drawnBy: 'component' as const,
      part: 'Kicker',
      guide: `${words} > p:nth-child(1)`,
    },
    {
      id: id('display'),
      drawnBy: 'token' as const,
      part: 'Display type',
      guide: `${words} > p:nth-child(2)`,
    },
    {
      id: id('lead'),
      drawnBy: 'component' as const,
      part: 'Lead',
      guide: `${words} > p:nth-child(3)`,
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
      drawnBy: 'missing' as const,
      part: 'Error note',
      guide: `${phone} > div:nth-child(4)`,
    },
    {
      id: id('open-log'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${phone} > div:nth-child(4) .bsec`,
    },
    ...workParts('phone', mode, `${phone} > div:nth-child(5)`),
  ];
};
