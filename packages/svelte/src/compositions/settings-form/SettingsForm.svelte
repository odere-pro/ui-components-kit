<script lang="ts">
  import '../shared/example.css';
  import './settings-form.css';
  import AppNav from '../../components/AppNav/AppNav.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Callout from '../../components/Callout/Callout.svelte';
  import Checkbox from '../../components/Checkbox/Checkbox.svelte';
  import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.svelte';
  import DocLayout from '../../components/DocLayout/DocLayout.svelte';
  import Field from '../../components/Field/Field.svelte';
  import Link from '../../components/Link/Link.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Select from '../../components/Select/Select.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { answerAfter } from '../shared/fake-server.ts';
  import { checked, days, languages, pages, readers, savedReaders } from './data.ts';
  import { settingsForm } from './settings-form.ts';

  const bind = settingsForm(answerAfter(1));
</script>

<div data-example="settings-form" {@attach whileShown(bind)}>
  <DocLayout title="Settings" kicker="Södermalm" leftLabel="App">
    {#snippet left()}
      <AppNav label="Pages" appName="Store orders" menuLabel="List of pages" items={pages} />
    {/snippet}
    <form class="settings-form" novalidate>
      <Callout icon="error" label="Fields to change" data-summary tabindex={-1} hidden>
        <ul class="settings-form-faults">
          {#each checked as name (name)}
            <li data-fault={name} hidden>
              <Link href={`#field-${name}`} label="Field to change" />
            </li>
          {/each}
        </ul>
      </Callout>
      <Section id="store" title="The store">
        <div class="settings-form-fields">
          <Field
            id="field-store-name"
            name="store-name"
            label="Name (required)"
            value="Södermalm"
            help="The customers see this name on each order."
            invalidLabel="Invalid."
            required
          />
          <Field
            id="field-web"
            name="web"
            label="Web address (required)"
            value="https://example.com/sodermalm"
            type="url"
            help="The page of the store in the web shop"
            invalidLabel="Invalid."
            required
          />
          <Select name="language" label="Language" value="sv" options={languages} />
        </div>
      </Section>
      <Section id="report" title="The weekly report">
        <div class="settings-form-fields">
          <Field
            id="field-report-name"
            name="report-name"
            label="Name of the report (required)"
            value="Open orders"
            invalidLabel="Invalid."
            required
          />
          <Select
            name="day"
            label="Day"
            value="monday"
            options={days}
            help="The report comes at 08:00."
          />
          <CheckboxGroup
            name="readers"
            label="Who gets the report"
            options={readers}
            values={savedReaders}
          />
          <Checkbox name="tax" label="Show each price with the tax" />
        </div>
      </Section>
      <div class="example-actions">
        <Button label="Put back the saved values" value="reset" /><Button
          label="Save the settings"
          value="submit"
          seal
          hidden
        />
        <p class="example-small" role="status" data-sending></p>
      </div>
    </form>
  </DocLayout>
  <Toast closeLabel="Close" />
</div>
