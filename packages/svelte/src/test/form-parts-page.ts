import { flushSync, mount, tick, unmount } from 'svelte';
import FormPartsProbe from './FormPartsProbe.svelte';

type Errors = { name: string; text: string }[];

export type FormPartsState = {
  value: string;
  filled: string | undefined;
  all: boolean;
  some: boolean;
  errors: Errors;
  found: Errors;
};

let probe: ReturnType<typeof FormPartsProbe> | undefined;

export const show = async (): Promise<void> => {
  if (probe) await unmount(probe);
  probe = mount(FormPartsProbe, { target: document.body });
  flushSync();
};

export const now = (): FormPartsState | undefined => probe?.now();

export const set = async (next: Partial<FormPartsState>): Promise<void> => {
  probe?.set(next);
  await tick();
};
