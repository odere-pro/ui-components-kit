export const CELL_LIMIT = 32;

export const isShortCell = (text: string): boolean => {
  const { length } = [...text.trim().replace(/\s+/g, ' ')];
  return length > 0 && length <= CELL_LIMIT;
};
