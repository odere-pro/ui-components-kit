import { firstParts } from './parts-1-to-5.ts';
import { lastParts } from './parts-6-to-9.ts';

export type HandbookSection = { id: string; title: string; text: string[] };
export type HandbookPart = {
  id: string;
  title: string;
  lead: string;
  sections: HandbookSection[];
};

const WORDS_PER_MINUTE = 130;

export const minutesOf = ({ lead, sections }: HandbookPart): number => {
  const words = [lead, ...sections.flatMap(({ title, text }) => [title, ...text])]
    .join(' ')
    .split(/\s+/);
  return Math.ceil(words.length / WORDS_PER_MINUTE);
};

export const parts = [...firstParts, ...lastParts].map((part, index) => ({
  ...part,
  number: String(index + 1),
}));

export const partLinks = parts.map((part) => ({
  id: part.id,
  number: part.number,
  label: `${part.title} · ${String(minutesOf(part))} min`,
}));

export const total = String(parts.length);
