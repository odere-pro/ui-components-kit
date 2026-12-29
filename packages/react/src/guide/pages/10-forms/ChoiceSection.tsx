'use client';

import './form.css';
import Autocomplete from '../../../components/Autocomplete/Autocomplete.tsx';
import Button from '../../../components/Button/Button.tsx';
import ButtonGroup from '../../../components/ButtonGroup/ButtonGroup.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import CheckboxGroup from '../../../components/CheckboxGroup/CheckboxGroup.tsx';
import Field from '../../../components/Field/Field.tsx';
import FileField from '../../../components/FileField/FileField.tsx';
import MultiSelect from '../../../components/MultiSelect/MultiSelect.tsx';
import Option from '../../../components/Option/Option.tsx';
import OptionGroup from '../../../components/OptionGroup/OptionGroup.tsx';
import Select from '../../../components/Select/Select.tsx';
import Slider from '../../../components/Slider/Slider.tsx';
import Table from '../../../components/Table/Table.tsx';
import TagField from '../../../components/TagField/TagField.tsx';
import TextArea from '../../../components/TextArea/TextArea.tsx';
import KitSection from '../../kit/KitSection.tsx';
import { cities, days, stores, values } from './choice-data.ts';
import { bindPressedButtons } from './pressed.ts';
import { useRoot, useShown } from '../../../use-root.ts';

export default function ChoiceSection() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindPressedButtons);
  return (
    <KitSection
      id="choices"
      title="Which control for which value"
      text="If the user picks from a list, count the answers first. Then ask if the user can pick 1 or several. Try the controls under the table."
    >
      <Table
        head={['The value', 'Use', 'Note']}
        rows={values}
        caption="Which control for which value"
        captionHidden
      />
      <div className="forms-choices">
        <div className="forms-choice">
          <h3>Field, type number</h3>
          <Field
            label="Agents at the same time"
            name="choice-agents"
            type="number"
            value="4"
            min="1"
            max="8"
            help="1 to 8"
          />
        </div>
        <div className="forms-choice">
          <h3>Slider</h3>
          <Slider
            label="Orders to check"
            name="choice-share"
            value={25}
            step={5}
            valueLabel={'{value}%'}
            help="A larger share takes more time"
          />
        </div>
        <div className="forms-choice">
          <h3>Field, type date</h3>
          <Field
            label="First day of the report"
            name="choice-day-one"
            type="date"
            value="2026-12-24"
          />
        </div>
        <div className="forms-choice">
          <h3>TextArea</h3>
          <TextArea label="What the report must answer" name="choice-question" />
        </div>
        <div className="forms-choice">
          <h3>FileField</h3>
          <FileField
            label="List of the orders"
            name="choice-orders"
            accept=".csv,text/csv"
            help="A CSV file of 5 MB or less"
          />
        </div>
        <div className="forms-choice">
          <h3>OptionGroup</h3>
          <OptionGroup label="Day of the report" name="choice-day" options={days} value="monday" />
        </div>
        <div className="forms-choice">
          <h3>CheckboxGroup</h3>
          <CheckboxGroup
            label="Stores in the report"
            name="choice-stores"
            options={stores}
            values={['north', 'south']}
          />
        </div>
        <div className="forms-choice">
          <h3>Option</h3>
          <fieldset className="forms-own-group">
            <legend>Who can open the report</legend>
            <Option label="Only me" name="choice-access" value="me" checked />
            <p>The next answer also sends an email to each person.</p>
            <Option label="My team" name="choice-access" value="team" />
          </fieldset>
        </div>
        <div className="forms-choice">
          <h3>Checkbox</h3>
          <Checkbox label="Send a copy to me" name="choice-copy" />
        </div>
        <div className="forms-choice">
          <h3>Select</h3>
          <Select label="Store of the report" name="choice-store" options={stores} value="north" />
        </div>
        <div className="forms-choice">
          <h3>MultiSelect</h3>
          <MultiSelect
            label="Stores to compare"
            name="choice-compare"
            options={stores}
            values={['south', 'west']}
            noneLabel="No store"
            countLabel={'{count} stores'}
          />
        </div>
        <div className="forms-choice">
          <h3>TagField</h3>
          <TagField
            label="Subjects of the report"
            name="choice-subject"
            values={['Deliveries', 'Returns']}
            addLabel="Add"
            removeLabel="Remove {entry}"
            addedText="{entry} is added."
            removedText="{entry} is removed."
            knownText="{entry} is in the list already."
            help="Press Enter after each subject"
          />
        </div>
        <div className="forms-choice">
          <h3>Autocomplete</h3>
          <Autocomplete
            label="City of the report"
            name="choice-city"
            options={cities}
            emptyLabel="No city of the list matches."
            countLabel={'Cities in the list: {count}'}
          />
        </div>
        <div className="forms-choice" ref={ref}>
          <h3>ButtonGroup</h3>
          <ButtonGroup label="Columns of the table" data-choice-buttons>
            <Button label="Store" pressed />
            <Button label="Day" pressed={false} />
            <Button label="Total" pressed />
          </ButtonGroup>
        </div>
      </div>
    </KitSection>
  );
}
