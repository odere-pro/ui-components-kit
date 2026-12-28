import { boolean, optional, optionalText, string, type Infer, type Shape } from './schema.ts';
import { problemsOf } from './given.ts';

export const figureProps = {
  alt: optionalText('a decorative picture'),
  src: optional(string()),
  caption: optional(string()),
  openLabel: optional(string()),
  closeLabel: optional(string()),
  wide: optional(boolean()),
} satisfies Shape;

export type FigureProps = Infer<typeof figureProps>;

export const figureProblems = problemsOf(figureProps, (props) => {
  const { src, alt, caption, openLabel, closeLabel, wide } = props;
  const opens = openLabel !== undefined;
  const faults: [boolean, string][] = [
    [
      src !== undefined && alt === undefined,
      'alt: a picture from src needs alt text, or "" for a decorative picture',
    ],
    [
      opens && caption === undefined,
      'caption: a Figure with openLabel needs a caption, the name of its window',
    ],
    [
      opens && closeLabel === undefined,
      'closeLabel: a Figure with openLabel needs the label of the button that closes the window',
    ],
    [
      wide === true && caption === undefined,
      'caption: a wide Figure needs a caption, the name of its scroll box',
    ],
  ];
  return faults.filter(([isFault]) => isFault).map(([, text]) => text);
});
