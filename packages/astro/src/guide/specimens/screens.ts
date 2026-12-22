import { screenPhone } from './screens-phone.ts';
import { workParts } from './screens-work.ts';
import { inSection, type Specimen } from './specimen.ts';

const destinations = 'tasks runs agents docs settings'.split(' ');
const states = ['working', 'waiting', 'error', 'done'];

const appParts = (mode: 'dark' | 'light', guide: string) => {
  const id = (name: string) => `screen-${name}-${mode}`;
  const part = (name: string) => `[data-specimen="${id(name)}"]`;
  const side = `${guide} > div:nth-child(1)`;
  const main = `${guide} > div:nth-child(2)`;
  const title = `${main} > div:nth-child(1)`;
  const words = `${title} > div:nth-child(2)`;
  const titleStory = `[data-specimen="${id('title')}"]`;
  const nav = `[data-specimen="screen-${mode}"] .ui-app-nav`;
  const table = `${main} > div:nth-child(3)`;
  return [
    { id: `screen-${mode}`, drawnBy: 'page' as const, part: 'Frame', guide },
    {
      id: id('side'),
      drawnBy: 'component' as const,
      part: 'Frame',
      guide: side,
      story: `[data-specimen="screen-${mode}"] aside[data-slot="left"]`,
    },
    {
      id: id('nav-title'),
      drawnBy: 'component' as const,
      part: 'AppNav',
      guide: `${side} > div > p`,
      story: `${nav} > [data-part="app-name"]`,
    },
    ...destinations.map((name, index) => ({
      id: id(`nav-${name}`),
      drawnBy: 'component' as const,
      part: 'AppNav',
      guide: `${side} > span:nth-child(${String(index + 2)})`,
      story: `${nav} li:nth-child(${String(index + 1)}) > a`,
    })),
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
      guide: `${words} > h3`,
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
      guide: `${main} > div:nth-child(2)`,
    },
    {
      id: id('stat-name'),
      drawnBy: 'component' as const,
      part: 'StatTiles',
      guide: `${main} > div:nth-child(2) > div:nth-child(1) > p:nth-child(1)`,
      story: `${part('stat-tiles')} > div:nth-child(1) > [data-part="name"]`,
    },
    {
      id: id('stat-value'),
      drawnBy: 'component' as const,
      part: 'StatTiles',
      guide: `${main} > div:nth-child(2) > div:nth-child(1) > p:nth-child(2)`,
      story: `${part('stat-tiles')} > div:nth-child(1) > [data-part="value"]`,
    },
    { id: id('sessions'), drawnBy: 'component' as const, part: 'DataTable', guide: table },
    {
      id: id('sessions-caption'),
      drawnBy: 'component' as const,
      part: 'Kicker',
      guide: `${table} > p`,
    },
    {
      id: id('sessions-head'),
      drawnBy: 'component' as const,
      part: 'DataTable',
      guide: `${table} thead tr`,
      story: `${part('sessions')} thead tr`,
    },
    {
      id: id('sessions-row'),
      drawnBy: 'component' as const,
      part: 'DataTable',
      guide: `${table} tbody tr:nth-child(2)`,
      story: `${part('sessions')} tbody tr:nth-child(2)`,
    },
    ...states.map((name, index) => ({
      id: id(`state-${name}`),
      drawnBy: 'component' as const,
      part: 'AgentState',
      guide: `${table} tbody tr:nth-child(${String(index + 1)}) > td:nth-child(2) > span`,
      story: `${part('sessions')} tbody tr:nth-child(${String(index + 1)}) .ui-agent-state`,
    })),
    {
      id: id('error-note'),
      drawnBy: 'component' as const,
      part: 'ErrorNote',
      guide: `${main} > div:nth-child(4)`,
    },
    {
      id: id('open-log'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${main} > div:nth-child(4) .bsec`,
      story: `[data-specimen="${id('error-note')}"] button`,
    },
    ...workParts('screen', mode, `${main} > div:nth-child(5)`),
  ];
};

export const screens: Specimen[] = [
  ...inSection('screens', [
    { id: 'section-screens', drawnBy: 'page', part: 'Section', guide: '#screens' },
    {
      id: 'title-screens',
      drawnBy: 'component',
      part: 'Section',
      guide: '#screens > div:nth-child(1) > h2',
      story: '[data-specimen="title-screens"] > h2',
    },
    {
      id: 'intro-screens',
      drawnBy: 'token',
      part: 'Body type',
      guide: '#screens > p:nth-child(2)',
    },
    {
      id: 'button-agent-idle',
      drawnBy: 'component',
      part: 'Button',
      guide: '#screens > div:nth-child(3) > button',
    },
    {
      id: 'title-phone',
      drawnBy: 'component',
      part: 'Section',
      guide: '#screens > h3:nth-child(6)',
      story: '.guide-group > section > h3',
    },
    { id: 'text-phone', drawnBy: 'token', part: 'Body type', guide: '#screens > p:nth-child(7)' },
    ...appParts('dark', '#screens > div:nth-child(4)'),
  ]),
  ...inSection('screens-light', appParts('light', '#screens > div:nth-child(5)')),
  ...inSection('screens-phone-dark', screenPhone('dark')),
  ...inSection('screens-phone-light', screenPhone('light')),
];
