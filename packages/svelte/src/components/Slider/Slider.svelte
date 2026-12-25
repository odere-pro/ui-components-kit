<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/slider.css';
  import {
    formControlParts,
    slider,
    sliderLimits,
    sliderProblems,
    sliderText,
    sliderValue,
    type SliderProps,
  } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import FormControl from '../../form/FormControl.svelte';
  import { whileShown } from '../../while-shown.ts';

  type Props = SliderProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SliderProps>;

  const uid = $props.id();
  const props: Props = $props();
  const {
    label,
    name,
    value: start,
    min = sliderLimits.min,
    max = sliderLimits.max,
    step = sliderLimits.step,
    valueLabel,
    help,
    disabled,
    ...attributes
  } = $derived(givenProps(slider.props, checked('Slider', props, sliderProblems)));
  const parts = $derived(formControlParts('slider', { help }, uid));
  const text = $derived(sliderText(start, valueLabel));
  const root = $derived(
    rootAttributes(
      {
        class: 'ui-slider',
        'data-part': 'root',
        'data-ui-slider': '',
        'data-ui-value-label': valueLabel,
      },
      attributes,
    ),
  );

  const bind = (element: HTMLElement) => {
    const input = element.querySelector('input');
    if (input) input.defaultValue = String(start);
    return sliderValue.bindSlider(element);
  };
</script>

<FormControl
  {root}
  {label}
  {parts}
  behaviour={whileShown(bind, [start, min, max, step, valueLabel])}
>
  {#snippet value()}<output data-part="value" for={parts.controlId} aria-live="off">
      {text}
    </output>{/snippet}
  <input
    data-part="control"
    id={parts.controlId}
    type="range"
    {name}
    defaultValue={start}
    {min}
    {max}
    {step}
    disabled={disabled === true}
    aria-valuetext={valueLabel === undefined ? undefined : text}
    aria-describedby={parts.describedBy}
  />
</FormControl>
