import type { ReactNode } from 'react';
import AgentAura from '../../components/AgentAura/AgentAura.tsx';
import Autocomplete from '../../components/Autocomplete/Autocomplete.tsx';
import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.tsx';
import Field from '../../components/Field/Field.tsx';
import FileField from '../../components/FileField/FileField.tsx';
import MultiSelect from '../../components/MultiSelect/MultiSelect.tsx';
import OptionGroup from '../../components/OptionGroup/OptionGroup.tsx';
import Section from '../../components/Section/Section.tsx';
import Select from '../../components/Select/Select.tsx';
import Slider from '../../components/Slider/Slider.tsx';
import TextArea from '../../components/TextArea/TextArea.tsx';
import { firstDay, vans } from './checks.ts';
import { care, items, openOrders, places } from './data.ts';
import { wordsOf } from './words-of.ts';

type PlaceProps = { name: string; className?: string; children: ReactNode };

function Place({ name, children, ...attributes }: PlaceProps) {
  return (
    <AgentAura {...attributes} stateLabel={wordsOf(name)} data-field={name}>
      {children}
    </AgentAura>
  );
}

function Trip() {
  return (
    <Section id="trip" title="The trip">
      <div className="new-delivery-rows">
        <Place name="from">
          <Select
            name="from"
            label="From (required)"
            defaultValue=""
            options={places}
            invalidLabel="Invalid."
            filledLabel=""
            help="The van loads here"
            required
          />
        </Place>
        <Place name="to">
          <Select
            name="to"
            label="To (required)"
            defaultValue=""
            options={places}
            invalidLabel="Invalid."
            filledLabel=""
            help="The trip ends here"
            required
          />
        </Place>
        <Place name="day">
          <Field
            name="day"
            label="Day (required)"
            type="date"
            min={firstDay}
            invalidLabel="Invalid."
            filledLabel=""
            help={`${firstDay} or later`}
            required
          />
        </Place>
        <Place name="time">
          <Field
            name="time"
            label="Time (required)"
            type="time"
            defaultValue="08:00"
            invalidLabel="Invalid."
            filledLabel=""
            help="The van leaves then"
            required
          />
        </Place>
      </div>
    </Section>
  );
}

function Goods() {
  return (
    <Section id="goods" title="The goods">
      <div className="new-delivery-rows">
        <Place name="item">
          <Autocomplete
            name="item"
            label="Item"
            options={items}
            emptyLabel="A new item"
            countLabel="Items in the list: {count}"
            invalidLabel="Invalid."
            filledLabel=""
            help="Choose one, or write a new one"
          />
        </Place>
        <Place name="boxes">
          <Field
            name="boxes"
            label="Boxes (required)"
            type="number"
            min="1"
            max="40"
            invalidLabel="Invalid."
            filledLabel=""
            help="Add 1 box for each order"
            required
          />
        </Place>
        <Place name="orders">
          <MultiSelect
            name="orders"
            label="Orders that go along"
            options={openOrders}
            noneLabel="No order"
            countLabel="{count} orders"
            filledLabel=""
            help="Each order that is not sent"
          />
        </Place>
        <Place name="care">
          <CheckboxGroup
            name="care"
            label="The driver must know"
            options={care}
            filledLabel=""
            help="Shows on the phone of the driver"
          />
        </Place>
      </div>
    </Section>
  );
}

function Van() {
  return (
    <Section id="van" title="The van">
      <div className="new-delivery-rows">
        <Place name="van">
          <OptionGroup
            name="van"
            label="Kind of van"
            defaultValue="small"
            options={vans.map(({ value, label }) => ({ value, label }))}
            invalidLabel="Invalid."
            filledLabel=""
            help="The number is for an empty van"
          />
        </Place>
        <Place name="free">
          <Slider
            name="free"
            label="Free space"
            defaultValue={100}
            step={10}
            valueLabel="{value}%"
            filledLabel=""
            help="Other goods can fill a part"
          />
        </Place>
      </div>
    </Section>
  );
}

function Driver() {
  return (
    <Section id="driver" title="For the driver">
      <div className="new-delivery-rows">
        <Place className="new-delivery-wide" name="note">
          <TextArea
            name="note"
            label="Note"
            rows={3}
            filledLabel=""
            help="Stops, doors and who to ask for"
          />
        </Place>
        <FileField
          className="new-delivery-wide"
          name="list"
          label="Packing list"
          accept=".pdf,.csv"
          invalidLabel="Invalid."
          help="A PDF or CSV file of 5 MB or less"
          data-field="list"
        />
      </div>
    </Section>
  );
}

export default function DeliveryFields() {
  return (
    <>
      <Trip />
      <Goods />
      <Van />
      <Driver />
    </>
  );
}
