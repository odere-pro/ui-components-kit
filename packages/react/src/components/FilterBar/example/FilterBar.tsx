import Card from '@odere-pro/ui-components-kit-react/Card';
import DataTable from '@odere-pro/ui-components-kit-react/DataTable';
import Field from '@odere-pro/ui-components-kit-react/Field';
import FilterBar from '@odere-pro/ui-components-kit-react/FilterBar';

const orders = `order,result,minutes
order-1,Pass,12
order-2,Fail,31
order-3,Pass,9`;

const plain = {
  display: 'grid',
  gap: 'var(--ui-space-5)',
  margin: 0,
  padding: 0,
  listStyle: 'none',
};

export default function Example() {
  return (
    <>
      <FilterBar
        table="orders"
        label="Filter by result"
        count="{shown} of {total} rows in {caption}"
        filters={[
          { value: '', label: 'All' },
          { value: 'Pass', label: 'Pass' },
          { value: 'Fail', label: 'Fail' },
        ]}
      />
      <DataTable
        id="orders"
        caption="Orders of today"
        csv={orders}
        badges={{ Pass: 'pass', Fail: 'fail' }}
        columns={{ minutes: 'number' }}
        filterColumns={['result']}
      />
      <h2 id="tasks-title">Tasks</h2>
      <Field id="find-task" type="search" label="Find a task" name="task" />
      <FilterBar
        list="tasks"
        searchField="find-task"
        label="Filter by state"
        count="{shown} of {total} tasks in {caption}"
        filters={[
          { value: '', label: 'All' },
          { value: 'done', label: 'Done' },
          { value: 'error', label: 'Error' },
        ]}
      />
      <ul id="tasks" role="list" aria-labelledby="tasks-title" style={plain}>
        <li data-values="done">
          <Card
            label="Done"
            title="Write the weekly report"
            text="The report is in the folder Reports."
          />
        </li>
        <li data-values="error">
          <Card label="Error" title="Count the open orders" text="The order list did not load." />
        </li>
        <li data-values="done">
          <Card
            label="Done"
            title="Sort the refunds by date"
            text="The oldest refund is now first."
          />
        </li>
      </ul>
    </>
  );
}
