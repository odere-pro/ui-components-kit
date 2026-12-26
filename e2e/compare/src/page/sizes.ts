import { LIBRARIES } from '../libraries.ts';

export const DESKTOP_STORY = 880;
export const LIST = 264;
export const GAP = 8;

export const WIDE_WINDOW = LIST + LIBRARIES.length * (DESKTOP_STORY + GAP) + GAP;

export type Size = { width: number; height: number; scale: number };

export const fit = (width: string, room: { width: number; height: number }): Size => {
  const wanted = width === 'fill' ? room.width : Number(width);
  const scale = Math.min(1, room.width / wanted);
  return { width: wanted, height: room.height / scale, scale };
};
