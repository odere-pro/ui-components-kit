export type Filler = { readonly take: () => void; readonly giveBack: () => void };

export const filledBy = (
  read: () => string | null | undefined,
  write: (next: string) => void,
): Filler => {
  let taken: string | undefined;
  return {
    take: () => {
      const text = read()?.trim();
      if (!text) return;
      taken = text;
      write('');
    },
    giveBack: () => {
      if (taken !== undefined && read() === '') write(taken);
    },
  };
};
