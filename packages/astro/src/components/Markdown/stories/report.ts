import { markdown, statTiles } from '@odere-pro/ui-components-kit-core';

export const { texts } = markdown.fixtures.default;
export const { tiles } = statTiles.fixtures.default;

export const report = `# The report of the week

The stores sent more orders on time than last week.

<!-- slot: numbers -->

## The next step

Read the open orders before 18:00.

<!-- slot: action -->

<!-- slot: unknown -->

The next report starts on Monday.
`;

export const emptyPlaces = `<!-- slot: none -->

# The report of the week

<!-- slot: none -->

## The next step

Read the open orders before 18:00.
`;
