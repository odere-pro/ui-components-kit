type Take = (used: ReadonlySet<string>) => readonly string[];

type Entry = { take: Take; ids: readonly string[] };

export type TextOnPage = { settle: () => void; leave: () => void };

const pages = new WeakMap<Document, Entry[]>();

const settleFrom = (texts: readonly Entry[], start: number): void => {
  const used = new Set(texts.slice(0, start).flatMap(({ ids }) => ids));
  for (const text of texts.slice(start)) {
    text.ids = text.take(used);
    for (const id of text.ids) used.add(id);
  }
};

export const joinPage = (page: Document, take: Take): TextOnPage => {
  const texts = pages.get(page) ?? [];
  pages.set(page, texts);
  const entry: Entry = { take, ids: [] };
  texts.push(entry);
  return {
    settle: () => {
      const at = texts.indexOf(entry);
      if (at >= 0) settleFrom(texts, at);
    },
    leave: () => {
      const at = texts.indexOf(entry);
      if (at < 0) return;
      texts.splice(at, 1);
      queueMicrotask(() => settleFrom(texts, 0));
    },
  };
};
