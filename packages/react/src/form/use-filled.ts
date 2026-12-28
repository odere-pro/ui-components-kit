import { useMemo, useState } from 'react';

export type Filler = { readonly take: () => void; readonly giveBack: () => void };

type Given = string | null | undefined;

export const useFilled = (given: Given): [string | undefined, Filler] => {
  const [shown, setShown] = useState({ given, isTaken: false });
  if (shown.given !== given) setShown({ given, isTaken: false });
  const filler = useMemo<Filler>(
    () => ({
      take: () => setShown((now) => ({ ...now, isTaken: true })),
      giveBack: () => setShown((now) => ({ ...now, isTaken: false })),
    }),
    [],
  );
  const text = given ?? undefined;
  const isTaken = shown.isTaken && shown.given === given && text !== undefined;
  return [isTaken ? '' : text, filler];
};
