import * as library from '@odere-pro/ui-components-kit-icons';

export type IconEntry = { readonly name: string; readonly job: string };

export type IconGroup = {
  readonly title: string;
  readonly text: string;
  readonly icons: readonly IconEntry[];
};

const entries = (jobs: Record<string, string>): IconEntry[] =>
  Object.entries(jobs).map(([name, job]) => ({ name, job }));

export const iconGroups: readonly IconGroup[] = [
  {
    title: 'Actions',
    text: 'For a button or a menu entry: the user does something. Take care with 2 names: Search is filters, and Filter is filter.',
    icons: entries({
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      copy: 'Copy',
      arrow_undo: 'Undo',
      arrow_clockwise: 'Refresh',
      arrow_up: 'Send',
      play: 'Run',
      stop: 'Stop',
      attach: 'Attach a file',
      arrow_download: 'Download',
      cloud_arrow_down: 'Get from the cloud',
      share_ios: 'Share',
      link: 'Copy a link',
      pin: 'Pin',
      eye: 'Show',
      eye_off: 'Hide',
      filters: 'Search',
      filter: 'Filter',
      arrow_sort: 'Sort',
      arrow_swap: 'Switch',
      options: 'Adjust',
      weather_sunny: 'Light mode',
      weather_moon: 'Dark mode',
    }),
  },
  {
    title: 'Moving around the app',
    text: 'For navigation: the user goes to a place, or opens and closes an area of the screen.',
    icons: entries({
      home: 'Home',
      settings: 'Settings',
      chevron_left: 'Back',
      chevron_right: 'Forward',
      chevron_down: 'Open a list',
      more_horizontal: 'More actions',
      navigation: 'List of pages',
      dismiss: 'Close',
      open: 'Leaves the site',
      panel_left: 'Left column',
      panel_right: 'Right column',
      panel_bottom: 'Bottom area',
      board: 'Layout',
      book_open: 'Guide',
    }),
  },
  {
    title: 'Files and data',
    text: 'For a thing in a list or a title: it says what kind of thing it is.',
    icons: entries({
      document: 'File',
      document_copy: 'Artifacts',
      folder: 'Folder',
      code: 'Code',
      window_console: 'Terminal',
      branch: 'Branch',
      database: 'Database',
      data_bar_vertical: 'Chart',
      data_pie: 'Parts of a total',
      text_bullet_list_ltr: 'List',
      text_align_left: 'Text',
      checkbox_checked: 'Tasks',
      tag: 'Category',
      organization: 'Structure',
      history: 'History',
      calendar: 'Calendar',
      globe: 'Website',
      color: 'Colours',
    }),
  },
  {
    title: 'States and messages',
    text: 'Next to a word that says the same, because an icon alone does not explain a state. The spinner is not for an agent at work: its words move.',
    icons: entries({
      checkmark: 'Done',
      subtract: 'Some chosen',
      warning: 'Warning',
      error_circle: 'Error',
      info: 'Information',
      question_circle: 'Help',
      alert: 'Notification',
      spinner_ios: 'Loading data',
      clock: 'Time',
      lock_closed: 'Locked',
      fingerprint: 'Confirm who you are',
    }),
  },
  {
    title: 'Agents and chats',
    text: 'For a screen where a person and an agent work together.',
    icons: entries({
      bot: 'Agent',
      person: 'Person',
      sparkle: 'Written by an agent',
      chat: 'Message',
      chat_multiple: 'All chats',
      chat_bubbles_question: 'Search the chats',
      wrench: 'Tool',
      shapes: 'Skills of an agent',
      plug_connected: 'Connection',
      clock_alarm: 'Planned run',
      mic: 'Microphone',
    }),
  },
];

const nameOf = (key: string): string =>
  key.slice(0, -2).replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

export const libraryNames: readonly string[] = Object.keys(library)
  .filter((key) => key.endsWith('20'))
  .map(nameOf);

const shown = iconGroups.flatMap(({ icons }) => icons.map(({ name }) => name));

export const groupProblems = (
  names: readonly string[] = shown,
  all: readonly string[] = libraryNames,
): string[] => [
  ...all.filter((name) => !names.includes(name)).map((name) => `"${name}" is in no group`),
  ...names.filter((name) => !all.includes(name)).map((name) => `"${name}" is not in the library`),
  ...names
    .filter((name, index) => names.indexOf(name) !== index)
    .map((name) => `"${name}" is in 2 groups`),
];
