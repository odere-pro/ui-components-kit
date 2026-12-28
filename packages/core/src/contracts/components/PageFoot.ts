import { defineContract, optional, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';

const PLACES = ['{version}', '{date}'];

const noVersion = { name: 'Orders guide', topLabel: 'Back to top', topHref: '#top' };

export const pageFoot = defineContract({
  name: 'PageFoot',
  group: 'component',
  props: {
    name: string(),
    version: optional(
      shape({ text: string(), label: string(), href: optional(string()), date: string() }),
    ),
    topLabel: optional(string()),
    topHref: optional(string()),
  },
  fixtures: {
    default: {
      ...noVersion,
      version: {
        text: 'Built from commit {version} of {date}',
        label: 'a1b2c3d',
        href: '#version',
        date: '2026-12-28',
      },
    },
    noVersion,
  },
});

export type PageFootProps = PropsOf<typeof pageFoot>;

const isDay = (date: string): boolean => {
  const day = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().slice(0, 10) === date;
};

export const versionPieces = (text: string): string[] =>
  text.split(/(\{version\}|\{date\})/).filter((piece) => piece !== '');

export const pageFootProblems = problemsOf(pageFoot.props, ({ version, topLabel, topHref }) => [
  ...(version === undefined || version.text.trim() === ''
    ? []
    : PLACES.filter((place) => !version.text.includes(place)).map(
        (place) => `version.text: the text has no ${place}`,
      )),
  ...(version === undefined || version.date.trim() === '' || isDay(version.date)
    ? []
    : [`version.date: ${version.date} is not a day in the form 2026-12-28`]),
  ...(topLabel !== undefined && topHref === undefined
    ? ['topLabel: a Link to the top needs topHref']
    : []),
]);
