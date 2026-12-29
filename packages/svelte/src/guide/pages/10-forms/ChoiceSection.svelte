<script lang="ts">
  import './form.css';
  import Autocomplete from '../../../components/Autocomplete/Autocomplete.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import ButtonGroup from '../../../components/ButtonGroup/ButtonGroup.svelte';
  import Checkbox from '../../../components/Checkbox/Checkbox.svelte';
  import CheckboxGroup from '../../../components/CheckboxGroup/CheckboxGroup.svelte';
  import Field from '../../../components/Field/Field.svelte';
  import FileField from '../../../components/FileField/FileField.svelte';
  import MultiSelect from '../../../components/MultiSelect/MultiSelect.svelte';
  import Option from '../../../components/Option/Option.svelte';
  import OptionGroup from '../../../components/OptionGroup/OptionGroup.svelte';
  import Select from '../../../components/Select/Select.svelte';
  import Slider from '../../../components/Slider/Slider.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import TagField from '../../../components/TagField/TagField.svelte';
  import TextArea from '../../../components/TextArea/TextArea.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import KitSection from '../../kit/KitSection.svelte';
  import { cities, days, stores, values } from './choice-data.ts';
  import { bindPressedButtons } from './pressed.ts';
</script>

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
  <div class="forms-choices">
    <div class="forms-choice">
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
    <div class="forms-choice">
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
    <div class="forms-choice">
      <h3>Field, type date</h3>
      <Field label="First day of the report" name="choice-day-one" type="date" value="2026-12-24" />
    </div>
    <div class="forms-choice">
      <h3>TextArea</h3>
      <TextArea label="What the report must answer" name="choice-question" />
    </div>
    <div class="forms-choice">
      <h3>FileField</h3>
      <FileField
        label="List of the orders"
        name="choice-orders"
        accept=".csv,text/csv"
        help="A CSV file of 5 MB or less"
      />
    </div>
    <div class="forms-choice">
      <h3>OptionGroup</h3>
      <OptionGroup label="Day of the report" name="choice-day" options={days} value="monday" />
    </div>
    <div class="forms-choice">
      <h3>CheckboxGroup</h3>
      <CheckboxGroup
        label="Stores in the report"
        name="choice-stores"
        options={stores}
        values={['north', 'south']}
      />
    </div>
    <div class="forms-choice">
      <h3>Option</h3>
      <fieldset class="forms-own-group">
        <legend>Who can open the report</legend>
        <Option label="Only me" name="choice-access" value="me" checked />
        <p>The next answer also sends an email to each person.</p>
        <Option label="My team" name="choice-access" value="team" />
      </fieldset>
    </div>
    <div class="forms-choice">
      <h3>Checkbox</h3>
      <Checkbox label="Send a copy to me" name="choice-copy" />
    </div>
    <div class="forms-choice">
      <h3>Select</h3>
      <Select label="Store of the report" name="choice-store" options={stores} value="north" />
    </div>
    <div class="forms-choice">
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
    <div class="forms-choice">
      <h3>TagField</h3>
      <TagField
        label="Subjects of the report"
        name="choice-subject"
        values={['Deliveries', 'Returns']}
        addLabel="Add"
        removeLabel={'Remove {entry}'}
        addedText={'{entry} is added.'}
        removedText={'{entry} is removed.'}
        knownText={'{entry} is in the list already.'}
        help="Press Enter after each subject"
      />
    </div>
    <div class="forms-choice">
      <h3>Autocomplete</h3>
      <Autocomplete
        label="City of the report"
        name="choice-city"
        options={cities}
        emptyLabel="No city of the list matches."
        countLabel={'Cities in the list: {count}'}
      />
    </div>
    <div class="forms-choice" {@attach whileShown(bindPressedButtons)}>
      <h3>ButtonGroup</h3>
      <ButtonGroup label="Columns of the table" data-choice-buttons>
        <Button label="Store" pressed /><Button label="Day" pressed={false} /><Button
          label="Total"
          pressed
        />
      </ButtonGroup>
    </div>
  </div>
</KitSection>
