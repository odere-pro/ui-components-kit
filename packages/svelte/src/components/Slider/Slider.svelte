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
  import { untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';
  import { rangeControl } from '../../form/controls.ts';
  import { filledBy } from '../../form/filled-by.ts';
  import { twoWay } from '../../two-way.svelte.ts';
  import FormControl from '../../form/FormControl.svelte';
  import { whileShown } from '../../while-shown.ts';

  type Props = SliderProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SliderProps>;

  const uid = $props.id();
  let {
    value: held = $bindable(),
    value: given,
    filledLabel = $bindable(),
    ...rest
  }: Props = $props();
  const filler = filledBy(
    () => filledLabel,
    (next) => (filledLabel = next),
  );
  let last = untrack(() => given);
  const kept = $derived.by(() => (last = given ?? last));
  const bound = twoWay(
    { given: () => kept, held: () => held, write: (next) => (held = next ?? kept) },
    rangeControl(() => valueLabel),
  );
  const others = $derived(
    checked('Slider', { ...rest, value: kept, filledLabel } as Props, sliderProblems) && {
      ...rest,
      filledLabel,
    },
  );
  const {
    label,
    name,
    min = sliderLimits.min,
    max = sliderLimits.max,
    step = sliderLimits.step,
    valueLabel,
    help,
    filledLabel: filled,
    disabled,
    ...attributes
  } = $derived(givenProps(slider.props, others));
  const parts = $derived(formControlParts('slider', { help, filledLabel: filled }, uid));
  const start = $derived(bound.start ?? 0);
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
  follow={bound.follow}
  {filler}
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
