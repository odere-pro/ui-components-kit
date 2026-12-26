import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';
import Field from '@odere-pro/ui-components-kit-react/Field';
import MultiSelect from '@odere-pro/ui-components-kit-react/MultiSelect';
import Select from '@odere-pro/ui-components-kit-react/Select';
import Slider from '@odere-pro/ui-components-kit-react/Slider';
import TextArea from '@odere-pro/ui-components-kit-react/TextArea';
import { useState, type SubmitEvent } from 'react';

const days = [
  { value: 'monday', label: 'Monday' },
  { value: 'friday', label: 'Friday' },
];
const moreDays = [...days, { value: 'sunday', label: 'Sunday' }];
const stores = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
];

export default function Form() {
  const [more, setMore] = useState(false);
  const [sent, setSent] = useState('');

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent([...data].map(([name, value]) => `${name}=${String(value)}`).join('&'));
  };

  return (
    <>
      <a data-next href="/none/">
        Next page
      </a>
      <button id="more" onClick={() => setMore(true)}>
        More days
      </button>
      <form id="report" onSubmit={send}>
        <Select
          id="day"
          label="Day"
          name="day"
          defaultValue="friday"
          help={more ? 'Choose a day of the week.' : 'The day of the report.'}
          options={more ? moreDays : days}
        />
        <Field id="title" label="Title" name="title" defaultValue="Orders" />
        <TextArea id="note" label="Note" name="note" defaultValue="None" />
        <Checkbox id="copy" label="Send a copy" name="copy" value="yes" defaultChecked />
        <MultiSelect
          id="stores"
          label="Stores"
          name="store"
          options={stores}
          noneLabel="No store"
          countLabel="{count} stores"
        />
        <Slider
          id="share"
          label="Share"
          name="share"
          defaultValue={50}
          step={5}
          valueLabel="{value}% of the orders"
        />
        <button id="send">Send</button>
        <button id="reset" type="reset">
          Start again
        </button>
      </form>
      <output id="sent">{sent}</output>
    </>
  );
}
