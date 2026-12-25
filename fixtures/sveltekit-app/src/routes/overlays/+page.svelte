<script lang="ts">
  import { resolve } from '$app/paths';
  import { dialogOpening, toastMessages } from '@odere-pro/ui-components-kit-core';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Dialog from '@odere-pro/ui-components-kit-svelte/Dialog.svelte';
  import Menu from '@odere-pro/ui-components-kit-svelte/Menu.svelte';
  import Toast from '@odere-pro/ui-components-kit-svelte/Toast.svelte';

  const items = [
    { value: 'copy', label: 'Copy the link', icon: 'link' },
    { value: 'pin', label: 'Pin the run', icon: 'pin', disabled: true },
    { value: 'delete', label: 'Delete the run', icon: 'delete' },
  ];
  let runs = $state(3);
  let named = $state('Run 1');
  let name = $state('');

  const part = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const say = (message: string) => toastMessages.showToast(part('toast'), { message });

  const listen = (page: HTMLElement) => {
    const heard: Record<string, (event: CustomEvent<{ value: string }>) => void> = {
      choose: ({ detail }) => {
        if (detail.value === 'delete') dialogOpening.openDialog(part('delete-run'));
        else say('Link copied');
      },
      confirm: (event) => {
        if ((event.target as HTMLElement).id === 'delete-run') {
          runs -= 1;
          say('Run deleted');
        } else if (name === '') event.preventDefault();
        else named = name;
      },
    };
    const stops = Object.entries(heard).map(([type, run]) => {
      page.addEventListener(type, run as EventListener);
      return () => page.removeEventListener(type, run as EventListener);
    });
    return () => stops.forEach((stop) => stop());
  };
</script>

<svelte:head><title>The parts on top of the page</title></svelte:head>

<div {@attach listen}>
  <a data-next href={resolve('/none')}>Next page</a>
  <h1>{named}</h1>
  <p id="runs">{runs} runs</p>
  <Menu label="More actions of the run" {items} id="more" />
  <Button label="Name the run" id="name" data-ui-dialog-open="name-run" hidden />
  <Dialog
    id="delete-run"
    title="Delete the run?"
    text="{runs} runs are in the history."
    confirmLabel="Delete the run"
    cancelLabel="Cancel"
    destructive
  />
  <Dialog id="name-run" title="Name the run" confirmLabel="Save the name" cancelLabel="Cancel">
    <label>Name <input id="run-name" bind:value={name} /></label>
  </Dialog>
  <Toast closeLabel="Close" id="toast" />
</div>
