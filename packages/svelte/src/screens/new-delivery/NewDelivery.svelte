<script lang="ts">
  import './new-delivery.css';
  import { arrowUndo16, bot16, stop16 } from '@odere-pro/ui-components-kit-icons';
  import AgentAura from '../../components/AgentAura/AgentAura.svelte';
  import AgentState from '../../components/AgentState/AgentState.svelte';
  import Autocomplete from '../../components/Autocomplete/Autocomplete.svelte';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import CheckboxGroup from '../../components/CheckboxGroup/CheckboxGroup.svelte';
  import ErrorSummary from '../../components/ErrorSummary/ErrorSummary.svelte';
  import Field from '../../components/Field/Field.svelte';
  import FileField from '../../components/FileField/FileField.svelte';
  import MultiSelect from '../../components/MultiSelect/MultiSelect.svelte';
  import OptionGroup from '../../components/OptionGroup/OptionGroup.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Select from '../../components/Select/Select.svelte';
  import Slider from '../../components/Slider/Slider.svelte';
  import Table from '../../components/Table/Table.svelte';
  import TextArea from '../../components/TextArea/TextArea.svelte';
  import Toast from '../../components/Toast/Toast.svelte';
  import { answerAfter } from '../../compositions/shared/fake-server.ts';
  import StoreApp from '../shared/StoreApp.svelte';
  import { firstDay, vans } from './checks.ts';
  import { care, items, openOrders, places, steps } from './data.ts';
  import { newDelivery } from './new-delivery.ts';

  const wordsOf = (name: string): string => steps.find((step) => step.name === name)?.words ?? '';
  const plan = [
    { name: 'from', label: 'From' },
    { name: 'to', label: 'To' },
    { name: 'day', label: 'Day' },
    { name: 'boxes', label: 'Boxes' },
  ];
</script>

<StoreApp
  name="new-delivery"
  current="new-delivery"
  title="New delivery"
  lead="Send goods and orders from 1 store to another."
  bind={newDelivery({ agent: answerAfter(1), server: answerAfter(1) })}
>
  <form class="new-delivery" novalidate>
    <div class="new-delivery-side">
      <Card
        title="agent-2 knows what to send"
        text="Uppsala waits for box M, and Malmö has 40. The agent fills in the form, and you check it."
        level={2}
        data-agent
      >
        <AgentState state="working" label="Working" step={wordsOf('from')} hidden />
        <p class="example-small" role="status" data-result></p>
        {#snippet actions()}
          <Button label="Let agent-2 fill in the form" value="fill">{@html bot16}</Button><Button
            label="Stop agent-2"
            value="stop"
            hidden
          >
            {@html stop16}
          </Button><Button label="Put back my values" value="put-back" hidden>
            {@html arrowUndo16}
          </Button>
        {/snippet}
      </Card>
      <Table caption="The plan" head={['Part', 'Value']} rows={[]}>
        {#snippet rowsContent()}
          <tbody>
            {#each plan as { name, label } (name)}
              <tr>
                <th scope="row" data-short>{label}</th>
                <td data-short data-plan={name} data-empty>Not set</td>
              </tr>
            {/each}
          </tbody>
        {/snippet}
      </Table>
    </div>
    <div class="new-delivery-fields">
      <ErrorSummary label="Error: 0 fields need a change" errors={[]} />
      <Section id="trip" title="The trip">
        <div class="new-delivery-rows">
          <AgentAura stateLabel={wordsOf('from')} data-field="from">
            <Select
              name="from"
              label="From (required)"
              value=""
              options={places}
              invalidLabel="Invalid."
              filledLabel=""
              help="The van loads here"
              required
            />
          </AgentAura>
          <AgentAura stateLabel={wordsOf('to')} data-field="to">
            <Select
              name="to"
              label="To (required)"
              value=""
              options={places}
              invalidLabel="Invalid."
              filledLabel=""
              help="The trip ends here"
              required
            />
          </AgentAura>
          <AgentAura stateLabel={wordsOf('day')} data-field="day">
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
          </AgentAura>
          <AgentAura stateLabel={wordsOf('time')} data-field="time">
            <Field
              name="time"
              label="Time (required)"
              type="time"
              value="08:00"
              invalidLabel="Invalid."
              filledLabel=""
              help="The van leaves then"
              required
            />
          </AgentAura>
        </div>
      </Section>
      <Section id="goods" title="The goods">
        <div class="new-delivery-rows">
          <AgentAura stateLabel={wordsOf('item')} data-field="item">
            <Autocomplete
              name="item"
              label="Item"
              options={items}
              emptyLabel="A new item"
              countLabel={'Items in the list: {count}'}
              invalidLabel="Invalid."
              filledLabel=""
              help="Choose one, or write a new one"
            />
          </AgentAura>
          <AgentAura stateLabel={wordsOf('boxes')} data-field="boxes">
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
          </AgentAura>
          <AgentAura stateLabel={wordsOf('orders')} data-field="orders">
            <MultiSelect
              name="orders"
              label="Orders that go along"
              options={openOrders}
              noneLabel="No order"
              countLabel={'{count} orders'}
              filledLabel=""
              help="Each order that is not sent"
            />
          </AgentAura>
          <AgentAura stateLabel={wordsOf('care')} data-field="care">
            <CheckboxGroup
              name="care"
              label="The driver must know"
              options={care}
              filledLabel=""
              help="Shows on the phone of the driver"
            />
          </AgentAura>
        </div>
      </Section>
      <Section id="van" title="The van">
        <div class="new-delivery-rows">
          <AgentAura stateLabel={wordsOf('van')} data-field="van">
            <OptionGroup
              name="van"
              label="Kind of van"
              value="small"
              options={vans.map(({ value, label }) => ({ value, label }))}
              invalidLabel="Invalid."
              filledLabel=""
              help="The number is for an empty van"
            />
          </AgentAura>
          <AgentAura stateLabel={wordsOf('free')} data-field="free">
            <Slider
              name="free"
              label="Free space"
              value={100}
              step={10}
              valueLabel={'{value}%'}
              filledLabel=""
              help="Other goods can fill a part"
            />
          </AgentAura>
        </div>
      </Section>
      <Section id="driver" title="For the driver">
        <div class="new-delivery-rows">
          <AgentAura class="new-delivery-wide" stateLabel={wordsOf('note')} data-field="note">
            <TextArea
              name="note"
              label="Note"
              rows={3}
              filledLabel=""
              help="Stops, doors and who to ask for"
            />
          </AgentAura>
          <FileField
            class="new-delivery-wide"
            name="list"
            label="Packing list"
            accept=".pdf,.csv"
            invalidLabel="Invalid."
            help="A PDF or CSV file of 5 MB or less"
            data-field="list"
          />
        </div>
      </Section>
    </div>
    <div class="example-actions">
      <Button label="Plan the delivery" sendingLabel="Planning" submit seal hidden />
      <p class="example-small" role="status" data-sending-status></p>
    </div>
  </form>
  {#snippet overlays()}<Toast closeLabel="Close" />{/snippet}
</StoreApp>
