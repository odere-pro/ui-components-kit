import { startShown, stopShown } from './while-shown.ts';

export const stopComponentScripts = (): void => stopShown();

export const startComponentScripts = (): void => startShown();
