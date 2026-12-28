<script lang="ts">
  import type { EventHandler } from 'svelte/elements';
  import Checkbox from '../components/Checkbox/Checkbox.svelte';
  import ErrorSummary from '../components/ErrorSummary/ErrorSummary.svelte';
  import Field from '../components/Field/Field.svelte';
  import type { FormPartsState } from './form-parts-page.ts';

  const page: FormPartsState = $state({
    value: '7',
    filled: 'Filled by agent-2',
    all: false,
    some: true,
    errors: [],
    found: [{ name: 'held', text: 'Held: Write 6 or less.' }],
  });

  export const now = (): FormPartsState => $state.snapshot(page);
  export const set = (next: Partial<FormPartsState>): void => {
    Object.assign(page, next);
  };

  const send: EventHandler<SubmitEvent, HTMLFormElement> = (event) => {
    event.preventDefault();
    page.errors = page.found;
  };
</script>

<form novalidate onsubmit={send}>
  <ErrorSummary label="Error: {page.errors.length}" errors={page.errors} />
  <Field
    label="Held"
    name="held"
    help="Help"
    bind:value={page.value}
    bind:filledLabel={page.filled}
  />
  <Field label="Free" name="free" help="Help" value="7" filledLabel="Filled by agent-2" />
  <Checkbox
    label="Held stores"
    name="held-all"
    bind:checked={page.all}
    bind:indeterminate={page.some}
  />
  <Checkbox label="Free stores" name="free-all" indeterminate />
  <button type="submit">Send</button>
  <button type="reset">Reset</button>
</form>
