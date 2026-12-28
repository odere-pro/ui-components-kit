'use client';

import '@odere-pro/ui-components-kit-css/components/slider.css';
import { useId, useState, type ComponentProps } from 'react';
import {
  formControlParts,
  givenProps,
  rootAttributes,
  slider,
  sliderLimits,
  sliderProblems,
  sliderText,
  sliderValue,
  type SliderProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { rangeControl } from '../../form/controls.ts';
import FormControl from '../../form/FormControl.tsx';
import { useFilled } from '../../form/use-filled.ts';
import { useFormValue, type OnChange } from '../../form/use-form-value.ts';
import { useRoot, useShown } from '../../use-root.ts';

type Own = Omit<ContractProps, 'value'> & {
  value?: number | undefined;
  defaultValue?: number | undefined;
  onChange?: OnChange<number> | undefined;
};
export type SliderProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function Slider({
  value,
  defaultValue,
  onChange,
  filledLabel,
  ref: page,
  ...props
}: SliderProps) {
  const uid = useId();
  const [filled, filler] = useFilled(filledLabel);
  const { root, ref } = useRoot(page);
  const [last, setLast] = useState(value);
  if (value !== undefined && value !== null && !Object.is(value, last)) setLast(value);
  const kept = value ?? last;
  checked(
    'Slider',
    { ...props, filledLabel, value: (kept ?? defaultValue) as ContractProps['value'] },
    sliderProblems,
  );
  const {
    label,
    name,
    min = sliderLimits.min,
    max = sliderLimits.max,
    step = sliderLimits.step,
    valueLabel,
    help,
    disabled,
    ...attributes
  } = givenProps(slider.props, props);
  const shown = useFormValue(root, { value: kept, defaultValue, onChange }, rangeControl) ?? 0;
  useShown(root, sliderValue.bindSlider, JSON.stringify([shown, min, max, step, valueLabel]));
  const parts = formControlParts('slider', { help, filledLabel: filled }, uid);
  const text = sliderText(shown, valueLabel);
  return (
    <FormControl
      root={rootAttributes(
        {
          className: 'ui-slider',
          'data-part': 'root',
          'data-ui-slider': '',
          'data-ui-value-label': valueLabel,
        },
        attributes,
      )}
      ref={ref}
      label={label}
      parts={parts}
      filler={filler}
      value={
        <output data-part="value" htmlFor={parts.controlId} aria-live="off">
          {text}
        </output>
      }
    >
      <input
        data-part="control"
        id={parts.controlId}
        type="range"
        name={name}
        defaultValue={shown}
        min={min}
        max={max}
        step={step}
        disabled={disabled === true}
        aria-valuetext={valueLabel === undefined ? undefined : text}
        aria-describedby={parts.describedBy}
      />
    </FormControl>
  );
}
