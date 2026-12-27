import Button from '@odere-pro/ui-components-kit-react/Button';
import Dialog from '@odere-pro/ui-components-kit-react/Dialog';
import Menu, { type MenuProps } from '@odere-pro/ui-components-kit-react/Menu';
import Toast from '@odere-pro/ui-components-kit-react/Toast';
import { dialogOpening } from '@odere-pro/ui-components-kit-core';
import { useRef, useState } from 'react';

const items: MenuProps['items'] = [
  { value: 'copy', label: 'Copy the link', icon: 'link' },
  { value: 'pin', label: 'Pin the run', icon: 'pin', disabled: true },
  { value: 'delete', label: 'Delete the run', icon: 'delete' },
];

export default function Overlays() {
  const [runs, setRuns] = useState(3);
  const [named, setNamed] = useState('Run 1');
  const [name, setName] = useState('');
  const [message, setMessage] = useState<string>();
  const question = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a data-next href="/none/">
        Next page
      </a>
      <h1>{named}</h1>
      <p id="runs">{runs} runs</p>
      <Menu
        label="More actions of the run"
        items={items}
        id="more"
        onChoose={({ detail }) => {
          if (detail.value !== 'delete') setMessage('Link copied');
          else if (question.current) dialogOpening.openDialog(question.current);
        }}
      />
      <Button label="Name the run" id="name" data-ui-dialog-open="name-run" hidden />
      <Dialog
        id="delete-run"
        ref={question}
        title="Delete the run?"
        text={`${runs} runs are in the history.`}
        confirmLabel="Delete the run"
        cancelLabel="Cancel"
        destructive
        onConfirm={() => {
          setRuns((now) => now - 1);
          setMessage('Run deleted');
        }}
      />
      <Dialog
        id="name-run"
        title="Name the run"
        confirmLabel="Save the name"
        cancelLabel="Cancel"
        onConfirm={(event) => {
          if (name === '') event.preventDefault();
          else setNamed(name);
        }}
      >
        <label>
          Name <input id="run-name" value={name} onChange={({ target }) => setName(target.value)} />
        </label>
      </Dialog>
      <Toast closeLabel="Close" id="toast" message={message} />
    </>
  );
}
