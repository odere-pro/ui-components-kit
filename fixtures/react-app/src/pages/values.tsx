import Autocomplete from '@odere-pro/ui-components-kit-react/Autocomplete';
import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';
import CheckboxGroup from '@odere-pro/ui-components-kit-react/CheckboxGroup';
import Field from '@odere-pro/ui-components-kit-react/Field';
import MultiSelect from '@odere-pro/ui-components-kit-react/MultiSelect';
import Option from '@odere-pro/ui-components-kit-react/Option';
import OptionGroup from '@odere-pro/ui-components-kit-react/OptionGroup';
import Select from '@odere-pro/ui-components-kit-react/Select';
import Slider from '@odere-pro/ui-components-kit-react/Slider';
import TextArea from '@odere-pro/ui-components-kit-react/TextArea';
import { useState } from 'react';

const optionsOf = (labels: string[]) =>
  labels.map((label) => ({ label, value: label.toLowerCase() }));
const days = optionsOf(['Monday', 'Friday']);
const kinds = optionsOf(['Short', 'Long']);
const stores = optionsOf(['North', 'South']);

const first = {
  title: 'Orders',
  note: 'None',
  town: 'Oslo',
  day: 'friday',
  kind: 'short',
  share: 50,
  copy: true,
  paper: false,
  teams: ['north'],
  stores: ['north'],
};
type Report = typeof first;

export default function Values() {
  const [report, setReport] = useState(first);
  const set =
    <Key extends keyof Report>(key: Key) =>
    (_: unknown, value: Report[Key]) =>
      setReport((now) => ({ ...now, [key]: value }));

  return (
    <>
      <a data-next href="/none/">
        Next page
      </a>
      <button
        id="again"
        onClick={() => setReport({ ...first, title: 'Again', share: 10, stores: [] })}
      >
        Again
      </button>
      <form>
        <Field id="title" label="Title" name="title" value={report.title} onChange={set('title')} />
        <TextArea id="note" label="Note" name="note" value={report.note} onChange={set('note')} />
        <Autocomplete
          id="town"
          label="Town"
          name="town"
          options={['Malmö', 'Oslo']}
          emptyLabel="No town."
          countLabel="Towns: {count}"
          value={report.town}
          onChange={set('town')}
        />
        <Select
          id="day"
          label="Day"
          name="day"
          options={days}
          value={report.day}
          onChange={set('day')}
        />
        <OptionGroup
          id="kind"
          label="Kind"
          name="kind"
          options={kinds}
          value={report.kind}
          onChange={set('kind')}
        />
        <Slider
          id="share"
          label="Share"
          name="share"
          step={5}
          valueLabel="{value}% of the orders"
          value={report.share}
          onChange={set('share')}
        />
        <Checkbox
          id="copy"
          label="Send a copy"
          name="copy"
          value="yes"
          checked={report.copy}
          onChange={set('copy')}
        />
        <Option
          id="paper"
          label="On paper"
          name="paper"
          value="yes"
          checked={report.paper}
          onChange={set('paper')}
        />
        <CheckboxGroup
          id="teams"
          label="Teams"
          name="team"
          options={stores}
          values={report.teams}
          onChange={set('teams')}
        />
        <MultiSelect
          id="stores"
          label="Stores"
          name="store"
          options={stores}
          noneLabel="No store"
          countLabel="{count} stores"
          values={report.stores}
          onChange={set('stores')}
        />
        <button id="reset" type="reset">
          Start again
        </button>
      </form>
      <output id="report">{JSON.stringify(report)}</output>
    </>
  );
}
