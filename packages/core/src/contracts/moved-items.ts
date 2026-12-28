export const movedItems = <T>(items: readonly T[], from: number, to: number): T[] => {
  const moved = [...items];
  if (from === to || !(from in items) || !(to in items)) return moved;
  moved.splice(to, 0, ...moved.splice(from, 1));
  return moved;
};
