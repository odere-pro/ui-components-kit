'use client';

import './confirm-a-delete.css';
import { arrowUndo16, delete16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import Dialog from '../../components/Dialog/Dialog.tsx';
import Section from '../../components/Section/Section.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import Icon from '../../Icon.tsx';
import Example from '../shared/Example.tsx';
import { bindConfirmADelete } from './confirm-a-delete.ts';
import { reports } from './data.ts';

export default function ConfirmADelete() {
  const overlays = (
    <>
      {reports.map(({ id, title }) => (
        <Dialog
          key={id}
          id={`delete-${id}`}
          title={`Delete the report ${title}?`}
          text="The report leaves the list of each store. The data of the orders stays."
          confirmLabel="Delete the report"
          cancelLabel="Cancel"
          data-card={`report-${id}`}
          data-message={`The report ${title} is deleted`}
        />
      ))}
      <Toast closeLabel="Close" buttonIcon={<Icon svg={arrowUndo16} />} />
    </>
  );
  return (
    <Example name="confirm-a-delete" bind={bindConfirmADelete} overlays={overlays}>
      <Section id="saved-reports" title="Saved reports">
        <div className="confirm-a-delete-cards">
          {reports.map(({ id, label, title, text }) => (
            <Card
              key={id}
              id={`report-${id}`}
              label={label}
              title={title}
              text={text}
              actions={
                <Button
                  label="Delete"
                  data-ui-dialog-open={`delete-${id}`}
                  hidden
                  labelContent={
                    <span data-part="label">
                      Delete
                      <VisuallyHidden text={` the report ${title}`} />
                    </span>
                  }
                >
                  <Icon svg={delete16} />
                </Button>
              }
            />
          ))}
        </div>
        <p className="example-text" data-muted="" data-empty="" hidden>
          You have no saved reports.
        </p>
      </Section>
    </Example>
  );
}
