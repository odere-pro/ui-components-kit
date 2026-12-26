'use client';

import SearchDialog from '@odere-pro/ui-components-kit-react/SearchDialog';

const groups = [
  {
    label: 'Runs',
    items: [
      { label: 'Weekly report', href: '/runs/41', icon: 'document', context: 'Run 41' },
      { label: 'Price check', href: '/runs/40', icon: 'document', context: 'Run 40' },
    ],
  },
  { label: 'Actions', items: [{ label: 'Start a run', value: 'start', icon: 'play' }] },
];

export default function SearchDialogExample() {
  return (
    <SearchDialog
      label="Search the runs"
      fieldLabel="Search runs and actions"
      closeLabel="Close the search"
      resultsLabel="Results"
      count="Results: {shown}"
      emptyText="Nothing matches. Try the number of a run."
      controlKey="Ctrl"
      searchPage="/search"
      groups={groups}
      onChoose={(event) => {
        if (event.detail.value === 'start') console.log('Start the run on the server here');
      }}
    />
  );
}
