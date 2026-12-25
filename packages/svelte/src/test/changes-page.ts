import { flushSync, mount, tick, unmount, type Component } from 'svelte';
import { createAttachmentKey } from 'svelte/attachments';
import * as core from '@odere-pro/ui-components-kit-core';
import BarChart from '../components/BarChart/BarChart.svelte';
import ChangePreview from '../components/ChangePreview/ChangePreview.svelte';
import Field from '../components/Field/Field.svelte';
import InlineDiff from '../components/InlineDiff/InlineDiff.svelte';
import MultiSelect from '../components/MultiSelect/MultiSelect.svelte';
import ReviewPanel from '../components/ReviewPanel/ReviewPanel.svelte';
import SearchDialog from '../components/SearchDialog/SearchDialog.svelte';
import ChangesProbe from './ChangesProbe.svelte';

type Values = Record<string, unknown>;

const hunk = (id: string, decision?: string): Values => ({
  id,
  lines: [{ change: 'added', text: `const ${id} = 1;` }],
  ...(decision === undefined ? {} : { decision }),
});
export const hunksWith = (...decisions: (string | undefined)[]): Values[] =>
  decisions.map((decision, i) => hunk(`h${String(i + 1)}`, decision));

const parts = {
  BarChart: [BarChart, core.barChart.fixtures.default],
  ChangePreview: [ChangePreview, core.changePreview.fixtures.default],
  Field: [
    Field,
    { label: 'Name', name: 'name', invalidLabel: 'Invalid.', message: 'Write a name.' },
  ],
  InlineDiff: [
    InlineDiff,
    { ...core.inlineDiff.fixtures.default, hunks: hunksWith(undefined, undefined) },
  ],
  MultiSelect: [MultiSelect, core.multiSelect.fixtures.default],
  ReviewPanel: [ReviewPanel, core.reviewPanel.fixtures.default],
  SearchDialog: [SearchDialog, core.searchDialog.fixtures.default],
  Tooltip: [undefined, {}],
} as const;

export type PartName = keyof typeof parts;

let shown: ReturnType<typeof ChangesProbe> | undefined;

export const show = async (name: PartName, given: Values = {}): Promise<void> => {
  if (shown) await unmount(shown);
  const [component, args] = parts[name];
  shown = mount(ChangesProbe, {
    target: document.body,
    props: {
      component: component as Component<Values> | undefined,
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
