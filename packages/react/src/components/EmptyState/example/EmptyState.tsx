'use client';

import { add16, folder20 } from '@odere-pro/ui-components-kit-icons';
import EmptyState from '@odere-pro/ui-components-kit-react/EmptyState';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export default function EmptyStateExample() {
  return (
    <>
      <h2>Runs</h2>
      <EmptyState
        title="No runs yet"
        text="Start a run to see its steps here."
        buttonLabel="Start a run"
        seal
        onStart={() => console.log('Start the first run here')}
        icon={<Icon svg={folder20} />}
        buttonIcon={<Icon svg={add16} />}
      />
    </>
  );
}
