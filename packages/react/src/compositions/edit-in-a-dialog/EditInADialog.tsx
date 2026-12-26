'use client';

import './edit-in-a-dialog.css';
import { edit16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import Dialog from '../../components/Dialog/Dialog.tsx';
import Field from '../../components/Field/Field.tsx';
import Section from '../../components/Section/Section.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import Icon from '../../Icon.tsx';
import Example from '../shared/Example.tsx';
import { facts } from './data.ts';
import { bindEditInADialog } from './edit-in-a-dialog.ts';

export default function EditInADialog() {
  const overlays = (
    <>
      <Dialog
        id="edit-store"
        title="Edit the store"
        text="The web shop shows the change at once."
        confirmLabel="Save"
        cancelLabel="Cancel"
      >
        <div className="example-fields">
          {facts.map(({ label, value, ...fact }) => (
            <Field
              key={fact.name}
              label={`${label} (required)`}
              invalidLabel="Invalid."
              required
              defaultValue={value}
              {...fact}
            />
          ))}
        </div>
      </Dialog>
      <Toast closeLabel="Close" />
    </>
  );
  return (
    <Example name="edit-in-a-dialog" bind={bindEditInADialog} overlays={overlays}>
      <Section id="stores" title="Stores">
        <Card
          className="edit-in-a-dialog-card"
          label="Store 14"
          title="Södermalm"
          actions={
            <Button label="Edit the store" data-ui-dialog-open="edit-store" hidden>
              <Icon svg={edit16} />
            </Button>
          }
        >
          <dl className="edit-in-a-dialog-facts">
            {facts.map(({ name, label, value }) => (
              <div key={name}>
                <dt className="example-small">{label}</dt>
                <dd data-fact={name}>{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </Section>
    </Example>
  );
}
