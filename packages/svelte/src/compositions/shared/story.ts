import { stopComponentScripts } from '../../test/component-scripts.ts';
import type { Bind, Stop } from './bind-example.ts';

export type Play = { canvasElement: HTMLElement };

const stops: Stop[] = [];

export const startExample = async (canvas: HTMLElement, ...binds: Bind[]): Promise<void> => {
  await document.fonts.ready;
  stopComponentScripts();
  stops.push(...binds.map((bind) => bind(canvas)));
};

export const keepPage = (): Stop => () => stops.splice(0).forEach((stop) => stop());
