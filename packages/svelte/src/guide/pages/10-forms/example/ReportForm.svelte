<script lang="ts">
  import Button from '../../../../components/Button/Button.svelte';
  import Callout from '../../../../components/Callout/Callout.svelte';
  import Card from '../../../../components/Card/Card.svelte';
  import ErrorNote from '../../../../components/ErrorNote/ErrorNote.svelte';
  import Field from '../../../../components/Field/Field.svelte';
  import Select from '../../../../components/Select/Select.svelte';

  const name = {
    label: 'Name of the report (required)',
    name: 'report',
    help: 'The team sees this name in the list.',
    required: true,
  };
  const days = [
    { value: 'monday', label: 'Monday' },
    { value: 'friday', label: 'Friday' },
  ];

  const start = (root: HTMLElement) => {
    const form = root.querySelector('form');
    const name = root.querySelector<HTMLInputElement>('input[name="report"]');
    const help = name?.closest('.ui-field')?.querySelector('[data-part="help"]');
    const message = root.querySelector('template')?.content.querySelector('[data-part="message"]');
    const button = root.querySelector<HTMLElement>('button[data-value="send"]');
    const status = root.querySelector('[data-status]');
    const error = root.querySelector<HTMLElement>('[data-error]');
    const sent = root.querySelector<HTMLElement>('[data-sent]');
    if (!form || !name || !help || !message || !button || !status || !error || !sent) return;
    let sending = false;

    const check = () => {
      const correct = name.value.trim() !== '';
      if (correct) message.remove();
      else help.before(message);
      name.setAttribute('aria-invalid', String(!correct));
      name.setAttribute('aria-describedby', correct ? help.id : `${message.id} ${help.id}`);
      return correct;
    };

    const showSending = (on: boolean) => {
      sending = on;
      button.setAttribute('aria-disabled', String(on));
      status.textContent = on ? 'Sending' : '';
    };

    const send = async () => {
      error.hidden = true;
      showSending(true);
      const body = new FormData(form);
      const answer = await fetch('/api/reports', { method: 'POST', body }).catch(() => undefined);
      showSending(false);
      error.hidden = answer?.ok === true;
      form.hidden = answer?.ok === true;
      sent.hidden = answer?.ok !== true;
      if (answer?.ok) sent.focus();
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (sending) return;
      if (check()) void send();
      else name.focus();
    });
    name.addEventListener('input', () => {
      if (name.getAttribute('aria-invalid') === 'true') check();
    });
    button.addEventListener('click', () => form.requestSubmit());
    error.addEventListener('retry', () => {
      button.focus();
      form.requestSubmit();
    });
  };
</script>

<report-form {@attach start}>
  <form novalidate>
    <Card title="New weekly report">
      <Field {...name} />
      <Select label="Day" name="day" options={days} />
      <div data-error hidden>
        <ErrorNote
          errorLabel="Error."
          message="The server did not answer. Your values are still here."
          buttonLabel="Send again"
        />
      </div>
      {#snippet actions()}
        <Button label="Create the report" value="send" seal /><span role="status" data-status
        ></span>
      {/snippet}
    </Card>
    <!-- svelte-ignore a11y_consider_explicit_label -->
    <button type="submit" hidden></button>
  </form>
  <div data-sent tabindex="-1" hidden>
    <Callout label="The report is made" icon="check">
      <p>The first one comes on the day that you chose.</p>
    </Callout>
  </div>
  <template>
    <Field {...name} invalidLabel="Invalid." message="Write a name, so the team can find it." />
  </template>
</report-form>
