'use client';

import './states.css';
import { useEffect } from 'react';
import List from '../../../components/List/List.tsx';
import KitSection from '../../kit/KitSection.tsx';
import KitValue from '../../kit/KitValue.tsx';
import StateCell from './StateCell.tsx';
import { stateRows, timeOf } from './part-data.ts';
import { bindShownStates } from './show-states.ts';

export default function StatesSection() {
  useEffect(() => bindShownStates(document), []);
  return (
    <KitSection
      id="states"
      title="States"
      text="A state shows what the user can do now. The first one of each row is live: point at it, press it, or go to it with the Tab key. The others are pictures of 1 state each."
    >
      {stateRows.map(({ part, title, text, states }) => (
        <div key={part} className="rules-states">
          <h3>{title}</h3>
          <p>{text}</p>
          <div>
            {states.map((state) => (
              <StateCell key={state} part={part} state={state} />
            ))}
          </div>
        </div>
      ))}
      <List
        itemsContent={
          <>
            <li>
              Do not take the focus ring away with <code>outline: none</code>. It is{' '}
              <KitValue size="focus.width" /> wide on each control.
            </li>
            <li>
              Each change of colour takes {timeOf('duration.hover')}. A control keeps its size in
              each state.
            </li>
          </>
        }
      />
    </KitSection>
  );
}
