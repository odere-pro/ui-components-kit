<script lang="ts">
  import './form.css';
  import Button from '../../../components/Button/Button.svelte';
  import Callout from '../../../components/Callout/Callout.svelte';
  import Card from '../../../components/Card/Card.svelte';
  import Checkbox from '../../../components/Checkbox/Checkbox.svelte';
  import CheckboxGroup from '../../../components/CheckboxGroup/CheckboxGroup.svelte';
  import ErrorNote from '../../../components/ErrorNote/ErrorNote.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import Select from '../../../components/Select/Select.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindForm } from './form.ts';
  import { content, days, emailField, formStates, nameField } from './form-data.ts';
</script>

<div class="guide-form" data-guide-form {@attach whileShown(bindForm)}>
  <div class="guide-form-test" data-form-test hidden>
    <Checkbox label="Test: the server does not answer" name="refuse" /><span>
      This is not part of the form.
    </span>
  </div>
  <div>
    <form novalidate>
      <Card title="New weekly report">
        <Field {...nameField} />
        <Field {...emailField} />
        <Select label="Day" name="day" options={days} help="The report comes in the morning." />
        <CheckboxGroup label="What it holds" name="content" options={content} values={['open']} />
        <div data-form-error hidden>
          <ErrorNote
            errorLabel="Error."
            message="The server did not answer, so the report is not made. Your values are still here."
            buttonLabel="Send again"
          />
        </div>
        {#snippet actions()}
          <Button label="Create the report" sendingLabel="Sending" submit seal hidden /><span
            class="guide-form-status"
            role="status"
            data-form-status
          ></span>
        {/snippet}
      </Card>
    </form>
    <div data-form-sent tabindex="-1" hidden>
      <Callout label="The report is made" icon="check">
        <p>The first one comes on the day that you chose.</p>
      </Callout>
      <Button label="Create one more" value="again" />
    </div>
  </div>
  <div class="guide-form-side">
    <div role="status">
      {#each formStates as { id, title }, index (id)}<h3 data-form-state={id} hidden={index > 0}>
          {title}
        </h3>{/each}
    </div>
    {#each formStates as { id, shows, why, app }, index (id)}<dl
        data-form-state={id}
        hidden={index > 0}
      >
        <div>
          <dt>What shows</dt>
          <dd>{shows}</dd>
        </div>
        <div>
          <dt>Why</dt>
          <dd>{why}</dd>
        </div>
        <div>
          <dt>What your app does</dt>
          <dd>{app}</dd>
        </div>
      </dl>{/each}
  </div>
</div>
