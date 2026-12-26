'use client';

import '../shared/example.css';
import './settings-form.css';
import AppNav from '../../components/AppNav/AppNav.tsx';
import Button from '../../components/Button/Button.tsx';
import Callout from '../../components/Callout/Callout.tsx';
import Checkbox from '../../components/Checkbox/Checkbox.tsx';
import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.tsx';
import DocLayout from '../../components/DocLayout/DocLayout.tsx';
import Field from '../../components/Field/Field.tsx';
import Link from '../../components/Link/Link.tsx';
import Section from '../../components/Section/Section.tsx';
import Select from '../../components/Select/Select.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { answerAfter } from '../shared/fake-server.ts';
import { checked, days, languages, pages, readers, savedReaders } from './data.ts';
import { settingsForm } from './settings-form.ts';

const bind = settingsForm(answerAfter(1));

export default function SettingsForm() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bind);
  return (
    <div data-example="settings-form" ref={ref}>
      <DocLayout
        title="Settings"
        kicker="Södermalm"
        leftLabel="App"
        left={
          <AppNav label="Pages" appName="Store orders" menuLabel="List of pages" items={pages} />
        }
      >
        <form className="settings-form" noValidate>
          <Callout icon="error" label="Fields to change" data-summary tabIndex={-1} hidden>
            <ul className="settings-form-faults">
              {checked.map((name) => (
                <li key={name} data-fault={name} hidden>
                  <Link href={`#field-${name}`} label="Field to change" />
                </li>
              ))}
            </ul>
          </Callout>
          <Section id="store" title="The store">
            <div className="settings-form-fields">
              <Field
                id="field-store-name"
                name="store-name"
                label="Name (required)"
                defaultValue="Södermalm"
                help="The customers see this name on each order."
                invalidLabel="Invalid."
                required
              />
              <Field
                id="field-web"
                name="web"
                label="Web address (required)"
                defaultValue="https://example.com/sodermalm"
                type="url"
                help="The page of the store in the web shop"
                invalidLabel="Invalid."
                required
              />
              <Select name="language" label="Language" defaultValue="sv" options={languages} />
            </div>
          </Section>
          <Section id="report" title="The weekly report">
            <div className="settings-form-fields">
              <Field
                id="field-report-name"
                name="report-name"
                label="Name of the report (required)"
                defaultValue="Open orders"
                invalidLabel="Invalid."
                required
              />
              <Select
                name="day"
                label="Day"
                defaultValue="monday"
                options={days}
                help="The report comes at 08:00."
              />
              <CheckboxGroup
                name="readers"
                label="Who gets the report"
                options={readers}
                defaultValues={savedReaders}
              />
              <Checkbox name="tax" label="Show each price with the tax" />
            </div>
          </Section>
          <div className="example-actions">
            <Button label="Put back the saved values" value="reset" />
            <Button label="Save the settings" value="submit" seal hidden />
            <p className="example-small" role="status" data-sending="" />
          </div>
        </form>
      </DocLayout>
      <Toast closeLabel="Close" />
    </div>
  );
}
