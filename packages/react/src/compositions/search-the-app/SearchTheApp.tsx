'use client';

import './search-the-app.css';
import Card from '../../components/Card/Card.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import SearchDialog from '../../components/SearchDialog/SearchDialog.tsx';
import Section from '../../components/Section/Section.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import Example from '../shared/Example.tsx';
import { filters, groups, hints, sections } from './data.ts';
import { bindSearchTheApp } from './search-the-app.ts';

export default function SearchTheApp() {
  const bar = (
    <header className="search-the-app-bar">
      <Kicker text="Store orders" />
      <SearchDialog
        label="Search the app"
        fieldLabel="Search orders, stores and reports"
        closeLabel="Close the search"
        resultsLabel="Results"
        count="Results: {shown}"
        emptyText="Nothing matches. Try the number of an order or the name of a store."
        controlKey="Ctrl"
        filtersLabel="Type of result"
        filters={filters}
        groups={groups}
        hints={hints}
      />
    </header>
  );
  return (
    <Example
      name="search-the-app"
      bind={bindSearchTheApp}
      bar={bar}
      overlays={<Toast closeLabel="Close" />}
    >
      {sections.map(({ id, title, cards }) => (
        <Section key={id} id={id} title={title}>
          <div className="search-the-app-cards">
            {cards.map((card) => (
              <Card key={card.id} {...card} />
            ))}
          </div>
        </Section>
      ))}
    </Example>
  );
}
