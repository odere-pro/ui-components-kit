<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import TagField from '@odere-pro/ui-components-kit-svelte/TagField.svelte';

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    console.log('Send to the server here', new FormData(event.currentTarget).getAll('subject'));
  };
</script>

<form onsubmit={send}>
  <TagField
    label="Subjects"
    name="subject"
    values={['Deliveries', 'Returns']}
    addLabel="Add"
    removeLabel={'Remove {entry}'}
    addedText={'{entry} is added.'}
    removedText={'{entry} is removed.'}
    knownText={'{entry} is in the list already.'}
    help="Press Enter after each subject."
  />
  <Button label="Save the subjects" submit />
</form>
