<script lang="ts">
  import Example from '../shared/Example.svelte';
  import BudgetChartContent from './BudgetChartContent.svelte';

  type Props = { measured?: number };

  const props: Props = $props();
</script>

<Example name="budget-chart"><BudgetChartContent {...props} /></Example>
