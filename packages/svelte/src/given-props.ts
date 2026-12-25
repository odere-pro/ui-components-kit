import { givenProps as givenByContract } from '@odere-pro/ui-components-kit-core';

export const attachmentsIn = (props: object): object =>
  Object.fromEntries(
    Object.getOwnPropertySymbols(props).map((key) => [key, Reflect.get(props, key) as unknown]),
  );

export const givenProps: typeof givenByContract = (shape, props) => ({
  ...givenByContract(shape, props),
  ...attachmentsIn(props),
});
