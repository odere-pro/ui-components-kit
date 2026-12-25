<script lang="ts">
  import './rules.css';
  import { menuList } from '@odere-pro/ui-components-kit-core';
  import Button from '../../../components/Button/Button.svelte';
  import Dialog from '../../../components/Dialog/Dialog.svelte';
  import Menu from '../../../components/Menu/Menu.svelte';
  import ProgressLog from '../../../components/ProgressLog/ProgressLog.svelte';
  import Table from '../../../components/Table/Table.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import { menuItems, oneStep, runHead, runRows, twoSteps } from './part-data.ts';

  const keyRows = menuList.keyboard.map(({ key, does }) => [key, does]);
</script>

<KitSection
  id="press"
  title="Mouse and keyboard"
  text="Everything that works with a mouse also works with the keyboard. The components do this already, so do not build your own menu or dialog."
>
  <KitRule
    title="A fill on hover says: you can press this"
    text="Point at a row on each side. If nothing happens on a click, the row must stay still."
    use="A row of the ProgressLog opens its details, so it has a fill on hover."
    avoid="A row of a Table that only shows data, with a fill on hover."
  >
    {#snippet useExample()}
      <div class="rules-wide">
        <ProgressLog {...oneStep} label="Steps of the run" steps={twoSteps} />
      </div>
    {/snippet}
    {#snippet avoidExample()}
      <div class="rules-wide rules-false-rows">
        <Table caption="Runs that you cannot open" captionHidden head={runHead} rows={runRows} />
      </div>
    {/snippet}
  </KitRule>
  <div class="rules-tries">
    <div>
      <h3>Try the Menu</h3>
      <p>The table below has its keys.</p>
      <Menu label="More actions" items={menuItems} />
    </div>
    <div>
      <h3>Try the Dialog</h3>
      <p>
        Tab stays inside it. Escape closes it, and the focus goes back to the button that opened it.
        If the user cannot undo the action, the focus starts on Cancel.
      </p>
      <Button label="Delete the report" data-ui-dialog-open="rules-try-dialog" hidden />
      <Dialog
        id="rules-try-dialog"
        title="Delete the report?"
        text="You cannot undo this."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        destructive
      />
    </div>
  </div>
  <Table caption="The keys of the Menu" head={['Key', 'What it does']} rows={keyRows} compact />
  <p>
    A button, a field and a menu entry are <KitValue size="height.control" /> high. On a phone, make the
    main button large: <KitValue size="height.large" />.
  </p>
</KitSection>
