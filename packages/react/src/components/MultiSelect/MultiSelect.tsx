'use client';

import '@odere-pro/ui-components-kit-css/components/multi-select.css';
import { useId, useLayoutEffect, type ComponentProps } from 'react';
import {
  formControlParts,
  givenProps,
  multiSelect,
  multiSelectPanel,
  multiSelectProblems,
  multiSelectSummary,
  partId,
  rootAttributes,
  type MultiSelectProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronDown16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { listControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import { inOrder } from '../../form/in-order.ts';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Checkbox from '../Checkbox/Checkbox.tsx';

type Own = ContractProps & {
  defaultValues?: ContractProps['values'];
  onChange?: OnChange<string[]> | undefined;
};
export type MultiSelectProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const showChoice = (root: HTMLElement): void => {
  const boxes = [...root.querySelectorAll('input')];
  const { uiNone = '', uiCount = '', uiRequired } = root.dataset;
  const ticked = boxes
    .filter((box) => box.checked)
    .map((box) => (box.closest('label')?.textContent ?? '').trim());
  const shown = root.querySelector('[data-part="summary"]');
  const text = multiSelectSummary(ticked, { noneLabel: uiNone, countLabel: uiCount });
  if (shown && shown.textContent !== text) shown.textContent = text;
  const missing = ticked.length === 0 ? uiRequired : undefined;
  for (const [index, box] of boxes.entries()) {
    const demand = index === 0 ? missing : undefined;
    box.required = demand === '';
    box.setCustomValidity(demand ?? '');
  }
};

const bind = (root: HTMLElement): (() => void) => {
  const page = root.ownerDocument;
  const show = (): void => showChoice(root);
  const onReset = (): void => void requestAnimationFrame(show);
  const stop = multiSelectPanel.bindMultiSelect(root);
  root.addEventListener('change', show);
  page.addEventListener('reset', onReset);
  return () => {
    root.removeEventListener('change', show);
    page.removeEventListener('reset', onReset);
    stop();
  };
};

const list = listControl(showChoice);

export default function MultiSelect({
  values,
  defaultValues,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: MultiSelectProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot(page);
  checked(
    'MultiSelect',
    { ...props, filledLabel, values: values ?? defaultValues },
    multiSelectProblems,
  );
  const {
    label,
    name,
    options,
    noneLabel,
    countLabel,
    requiredMessage,
    help,
    message,
    invalidLabel,
    required,
    disabled,
    ...attributes
  } = givenProps(multiSelect.props, props);
  const demand = required === true ? (requiredMessage ?? '') : undefined;
  useShown(root, bind);
  const start =
    useFormValue(
      root,
      {
        value: inOrder(options, values),
        defaultValue: inOrder(options, defaultValues),
        onChange,
      },
      list,
    ) ?? [];
  useLayoutEffect(() => {
    if (root.current) showChoice(root.current);
  });
  const parts = formControlParts(
    'multi-select',
    { help, message, invalidLabel, filledLabel: filled },
    uid,
  );
  const summaryId = partId('multi-select', 'summary', uid);
  const panelId = partId('multi-select', 'panel', uid);
  const summary = multiSelectSummary(
    options.filter((option) => start.includes(option.value)).map((option) => option.label),
    { noneLabel, countLabel },
  );
  return (
    <FormControl
      root={rootAttributes(
        {
          className: 'ui-multi-select',
          'data-part': 'root',
          'data-ui-multi-select': '',
          'data-ui-none': noneLabel,
          'data-ui-count': countLabel,
          'data-ui-required': demand,
        },
        attributes,
      )}
      ref={ref}
      label={label}
      parts={parts}
      filler={filler}
    >
      <button
        type="button"
        data-part="control"
        id={parts.controlId}
        popoverTarget={panelId}
        disabled={disabled === true}
        data-invalid={parts.message === undefined ? undefined : ''}
        aria-labelledby={`${parts.labelId} ${summaryId}`}
        aria-describedby={parts.describedBy}
        aria-controls={panelId}
      >
        <span data-part="summary" id={summaryId}>
          {summary}
        </span>
      </button>
      <span data-part="chevron">
        <Icon svg={chevronDown16} />
      </span>
      <div
        data-part="panel"
        id={panelId}
        role="group"
        popover="auto"
        tabIndex={-1}
        aria-labelledby={parts.labelId}
        aria-describedby={parts.describedBy}
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            checked={start.includes(option.value)}
            disabled={disabled === true}
          />
        ))}
      </div>
    </FormControl>
  );
}
