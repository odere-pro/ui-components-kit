'use client';

import '@odere-pro/ui-components-kit-css/components/card-grid.css';
import { useCallback, useId, useState, type ComponentProps, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  cardGrid,
  cardGridEvents,
  cardGridProblems,
  cardMoves,
  cardText,
  givenProps,
  partId,
  rootAttributes,
  type CardGridItem,
  type CardGridProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { chevronLeft16, chevronRight16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'CardGrid'> & { card?: (item: CardGridItem) => ReactNode };
export type CardGridProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

const useOrder = (items: readonly CardGridItem[]) => {
  const values = items.map(({ value }) => value);
  const given = JSON.stringify(values);
  const [order, setOrder] = useState({ given, values });
  if (order.given !== given) setOrder({ given, values });
  const showOrder = useCallback(
    (next: string[]) => flushSync(() => setOrder((last) => ({ ...last, values: next }))),
    [],
  );
  const shown = order.given === given ? order.values : values;
  const cards = shown.flatMap((value) => items.find((item) => item.value === value) ?? []);
  return { cards, showOrder };
};

export default function CardGrid({ card, ref: page, ...props }: CardGridProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(cardGridEvents, props);
  const {
    label,
    items,
    arrange,
    earlierLabel,
    laterLabel,
    removeLabel,
    movedText,
    removedText,
    ...attributes
  } = givenProps(cardGrid.props, checked('CardGrid', others, cardGridProblems));
  const canArrange = arrange === true;
  const { cards, showOrder } = useOrder(items);
  const bind = useCallback(
    (element: HTMLElement) =>
      canArrange ? cardMoves.bindCardGrid(element, showOrder) : () => undefined,
    [canArrange, showOrder],
  );
  useEvents(root, listeners);
  useShown(root, bind);
  const base = partId('card-grid', 'card', uid);
  const own = {
    className: 'ui-card-grid',
    'data-part': 'root',
    ...(canArrange
      ? { 'data-ui-card-grid': '', 'data-moved': movedText, 'data-removed': removedText }
      : {}),
  };
  return (
    <div {...rootAttributes(own, attributes)} ref={ref}>
      <ul role="list" data-part="grid" aria-label={label}>
        {cards.map((item, at) => (
          <li
            key={item.value}
            data-part="cell"
            data-value={item.value}
            data-wide={item.wide === true ? '' : undefined}
          >
            {canArrange && (
              <div data-part="tools" role="group" aria-labelledby={`${base}-${at}`}>
                <span id={`${base}-${at}`}>{item.label}</span>
                <Button
                  label={cardText(earlierLabel, item.label)}
                  iconAlone
                  data-part="earlier"
                  aria-disabled={at === 0 ? 'true' : undefined}
                >
                  <Icon svg={chevronLeft16} />
                </Button>
                <Button
                  label={cardText(laterLabel, item.label)}
                  iconAlone
                  data-part="later"
                  aria-disabled={at === cards.length - 1 ? 'true' : undefined}
                >
                  <Icon svg={chevronRight16} />
                </Button>
                <Button label={cardText(removeLabel, item.label)} iconAlone data-part="remove">
                  <Icon svg={dismiss16} />
                </Button>
              </div>
            )}
            <div data-part="content">{card?.(item)}</div>
          </li>
        ))}
      </ul>
      {canArrange && (
        <>
          <div data-part="place" aria-hidden="true" hidden />
          <p className="ui-visually-hidden" role="status" data-part="status" />
        </>
      )}
    </div>
  );
}
