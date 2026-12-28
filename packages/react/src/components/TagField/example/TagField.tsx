'use client';

import type { SubmitEvent } from 'react';
import Button from '@odere-pro/ui-components-kit-react/Button';
import TagField from '@odere-pro/ui-components-kit-react/TagField';

const send = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('Send to the server here', new FormData(event.currentTarget).getAll('subject'));
};

export default function TagFieldExample() {
  return (
    <form onSubmit={send}>
      <TagField
        label="Subjects"
        name="subject"
        values={['Deliveries', 'Returns']}
        addLabel="Add"
        removeLabel="Remove {entry}"
        addedText="{entry} is added."
        removedText="{entry} is removed."
        knownText="{entry} is in the list already."
        help="Press Enter after each subject."
      />
      <Button label="Save the subjects" submit />
    </form>
  );
}
