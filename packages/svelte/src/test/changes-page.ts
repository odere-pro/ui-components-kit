import { flushSync, mount, tick, unmount, type Component } from 'svelte';
import { createAttachmentKey } from 'svelte/attachments';
import * as core from '@odere-pro/ui-components-kit-core';
import AgentState from '../components/AgentState/AgentState.svelte';
import Autocomplete from '../components/Autocomplete/Autocomplete.svelte';
import BarChart from '../components/BarChart/BarChart.svelte';
import ChangePreview from '../components/ChangePreview/ChangePreview.svelte';
import Checkbox from '../components/Checkbox/Checkbox.svelte';
import Dialog from '../components/Dialog/Dialog.svelte';
import Field from '../components/Field/Field.svelte';
import InlineCommand from '../components/InlineCommand/InlineCommand.svelte';
import InlineDiff from '../components/InlineDiff/InlineDiff.svelte';
import Kbd from '../components/Kbd/Kbd.svelte';
import MultiSelect from '../components/MultiSelect/MultiSelect.svelte';
import OptionGroup from '../components/OptionGroup/OptionGroup.svelte';
import Pager from '../components/Pager/Pager.svelte';
import ReviewPanel from '../components/ReviewPanel/ReviewPanel.svelte';
import SearchDialog from '../components/SearchDialog/SearchDialog.svelte';
import Slider from '../components/Slider/Slider.svelte';
import StatusBar from '../components/StatusBar/StatusBar.svelte';
import Tabs from '../components/Tabs/Tabs.svelte';
import TagField from '../components/TagField/TagField.svelte';
import Toast from '../components/Toast/Toast.svelte';
import WorkSummaryExample from '../components/WorkSummary/example/WorkSummary.svelte';
import AuraProbe from './AuraProbe.svelte';
import CardGridProbe from './CardGridProbe.svelte';
import ChangesProbe from './ChangesProbe.svelte';
import DialogProbe from './DialogProbe.svelte';
import TaskListProbe from './TaskListProbe.svelte';
import CopyProbe from './CopyProbe.svelte';
import FigureProbe from './FigureProbe.svelte';
import TooltipProbe from './TooltipProbe.svelte';

type Values = Record<string, unknown>;

const hunk = (id: string, decision?: string): Values => ({
  id,
  lines: [{ change: 'added', text: `const ${id} = 1;` }],
  ...(decision === undefined ? {} : { decision }),
});
export const hunksWith = (...decisions: (string | undefined)[]): Values[] =>
  decisions.map((decision, i) => hunk(`h${String(i + 1)}`, decision));

const parts = {
  AgentState: [AgentState, { state: 'working', label: 'Working', step: 'Writes the file' }],
  AgentAura: [AuraProbe, { stateLabel: 'The agent writes' }],
  Autocomplete: [Autocomplete, core.autocomplete.fixtures.default],
  BarChart: [BarChart, core.barChart.fixtures.default],
  CardGrid: [CardGridProbe, core.cardGrid.fixtures.arrange],
  ChangePreview: [ChangePreview, core.changePreview.fixtures.default],
  Checkbox: [Checkbox, core.checkbox.fixtures.default],
  CopyButton: [CopyProbe, {}],
  Dialog: [Dialog, core.dialog.fixtures.default],
  DialogBound: [DialogProbe, core.dialog.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  Figure: [
    FigureProbe,
    { caption: 'Figure 3: the 3 steps.', openLabel: 'Open large', closeLabel: 'Close' },
  ],
  InlineCommand: [InlineCommand, core.inlineCommand.fixtures.default],
  InlineDiff: [
    InlineDiff,
    { ...core.inlineDiff.fixtures.default, hunks: hunksWith(undefined, undefined) },
  ],
  Kbd: [Kbd, core.kbd.fixtures.default],
  MultiSelect: [MultiSelect, core.multiSelect.fixtures.default],
  OptionGroup: [OptionGroup, core.optionGroup.fixtures.disabledOption],
  ReviewPanel: [ReviewPanel, core.reviewPanel.fixtures.default],
  SearchDialog: [SearchDialog, core.searchDialog.fixtures.default],
  StatusBar: [StatusBar, core.statusBar.fixtures.default],
  Pager: [Pager, core.pager.fixtures.default],
  Tabs: [Tabs, { ...core.tabs.fixtures.closable }],
  TaskList: [
    TaskListProbe,
    {
      tasks: [
        { id: 'a', title: 'Count the orders', values: 'error' },
        { id: 'b', title: 'Sort the orders', values: 'done' },
      ],
    },
  ],
  Slider: [Slider, { label: 'Distance', name: 'distance', value: 10, valueLabel: '{value} km' }],
  TagField: [TagField, core.tagField.fixtures.default],
  Toast: [Toast, core.toast.fixtures.default],
  Tooltip: [TooltipProbe, {}],
  WorkSummaryExample: [WorkSummaryExample, {}],
} as const;

export type PartName = keyof typeof parts;

let shown: ReturnType<typeof ChangesProbe> | undefined;

export const show = async (name: PartName, given: Values = {}): Promise<void> => {
  if (shown) await unmount(shown);
  const [component, args] = parts[name];
  shown = mount(ChangesProbe, {
    target: document.body,
    props: {
      component: component as unknown as Component<Values>,
      args: { ...args, ...given },
    },
  });
  flushSync();
};

export const change = async (values: Values): Promise<void> => {
  shown?.change(values);
  await tick();
  await tick();
};

export const setAgentState = (value: core.AgentStateProps): void =>
  core.stateChange.setAgentState(document.body, value);

export const setMessage = (text: string): void => {
  const control = document.querySelector('[data-part="control"]');
  if (control) core.formMessages.setMessage(control, text);
};

export const stopDefault = (event: string): void =>
  document.body.addEventListener(event, (sent) => sent.preventDefault(), { once: true });

export const showWithAttachment = (name: PartName): Promise<void> =>
  show(name, {
    [createAttachmentKey()]: (root: Element) => root.setAttribute('data-attached', ''),
  });
