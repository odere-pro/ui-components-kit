export type Box = { left: number; top: number; bottom: number };
export type Size = { width: number; height: number };
export type Place = { left: number; top: number; side: 'below' | 'above'; room: number };

export function placeList(trigger: Box, list: Size, view: Size, gap: number): Place {
  const below = view.height - trigger.bottom - gap * 2;
  const above = trigger.top - gap * 2;
  const side = list.height <= below || below >= above ? 'below' : 'above';
  const room = Math.max(0, side === 'below' ? below : above);
  const height = Math.min(list.height, room);
  const last = view.width - gap - list.width;
  return {
    left: Math.max(gap, Math.min(trigger.left, last)),
    top: side === 'below' ? trigger.bottom + gap : trigger.top - gap - height,
    side,
    room,
  };
}
