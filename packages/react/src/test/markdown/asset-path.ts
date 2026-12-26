export const assetPath = (address: string): string =>
  URL.canParse(address) ? new URL(address).pathname : address;
