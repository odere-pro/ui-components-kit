import type {
  appNavEvents,
  cardGridEvents,
  cardMoves,
  changePreviewEvents,
  composerEvents,
  dialogEvents,
  entryList,
  fileChoice,
  fileFieldEvents,
  frameEvents,
  emptyStateEvents,
  errorNoteEvents,
  inlineDiffEvents,
  menuEvents,
  pagerEvents,
  progressBarEvents,
  reviewPanelEvents,
  searchDialogEvents,
  searchWindow,
  statusBarEvents,
  sideColumns,
  summary,
  tableChoices,
  tableEvents,
  tabsEvents,
  tagFieldEvents,
  taskCardEvents,
  toastEvents,
} from '@odere-pro/ui-components-kit-core';

type Events<Names extends readonly string[], Details = unknown> = {
  [Name in Names[number]]: Name extends keyof Details ? Details[Name] : null;
};
type Part = { id: string };
type Choice = { value: string };

export type ComponentEvents = {
  AppNav: Events<typeof appNavEvents, { chooseItem: Choice }>;
  CardGrid: Events<
    typeof cardGridEvents,
    { moveCard: cardMoves.CardMove; removeCard: cardMoves.CardRemove }
  >;
  ChangePreview: Events<typeof changePreviewEvents>;
  Composer: Events<typeof composerEvents, { send: { text: string } }>;
  Dialog: Events<typeof dialogEvents>;
  EmptyState: Events<typeof emptyStateEvents>;
  ErrorNote: Events<typeof errorNoteEvents>;
  FileField: Events<typeof fileFieldEvents, { chooseFiles: fileChoice.FileChoice }>;
  Frame: Events<typeof frameEvents, { changeSide: sideColumns.SideChange }>;
  InlineDiff: Events<typeof inlineDiffEvents, { accept: Part; reject: Part; undo: Part }>;
  Menu: Events<typeof menuEvents, { choose: Choice }>;
  Pager: Events<typeof pagerEvents, { changePage: { page: number }; changeSize: { size: number } }>;
  ProgressBar: Events<typeof progressBarEvents>;
  ReviewPanel: Events<typeof reviewPanelEvents, { showFile: { file: string } }>;
  SearchDialog: Events<
    typeof searchDialogEvents,
    {
      openSearch: null;
      searchText: searchWindow.SearchText;
      choose: Choice;
      chooseAction: searchWindow.ActionChoice;
      compose: { text: string };
    }
  >;
  StatusBar: Events<typeof statusBarEvents, { chooseItem: Choice }>;
  Table: Events<
    typeof tableEvents,
    { changeSort: tableChoices.TableSort; chooseRow: tableChoices.RowChoice }
  >;
  Tabs: Events<typeof tabsEvents, { chooseTab: Choice; closeTab: Choice }>;
  TagField: Events<
    typeof tagFieldEvents,
    { addEntry: entryList.EntryChange; removeEntry: entryList.EntryChange }
  >;
  TaskCard: Events<typeof taskCardEvents>;
  Toast: Events<typeof toastEvents>;
  WorkSummary: { summaryToggle: summary.SummaryToggle };
};

export type EventProps<Name extends keyof ComponentEvents> = {
  [Event in keyof ComponentEvents[Name] & string as `on${Event}`]?:
    ((event: CustomEvent<ComponentEvents[Name][Event]>) => void) | undefined;
};
