import type { AppNavProps } from '@odere-pro/ui-components-kit-core';

export const screens = [
  { name: 'overview', label: 'Overview', icon: 'home' },
  { name: 'orders', label: 'Orders', icon: 'text_bullet_list_ltr' },
  { name: 'new-delivery', label: 'New delivery', icon: 'calendar' },
  { name: 'assistant', label: 'Assistant', icon: 'chat' },
  { name: 'agent-tasks', label: 'Agent tasks', icon: 'bot' },
  { name: 'weekly-report', label: 'Weekly report', icon: 'document' },
] as const;

export type Screen = (typeof screens)[number]['name'];

export const hrefOf = (screen: Screen): string => `./?path=/story/examples-${screen}--default`;

export const orderHref = (number: string): string =>
  `./?path=/story/examples-order-pages--order-${number}`;

export const pagesFor = (current: Screen): AppNavProps['items'] =>
  screens.map(({ name, label, icon }) => ({
    label,
    href: hrefOf(name),
    icon,
    ...(name === current ? { current: true } : {}),
  }));
