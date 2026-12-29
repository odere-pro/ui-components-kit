export const subgroups = {
  Components: ['Actions', 'Forms', 'AI overlay', 'Overlays', 'Text', 'Data', 'Status', 'Agent'],
  Compositions: [
    'Overlays',
    'Forms',
    'Navigation',
    'Content',
    'Markdown',
    'Data',
    'Feedback',
    'Agent',
  ],
} as const;

export const screenOrder = [
  'Overview',
  'Orders',
  'Order',
  'New delivery',
  'Assistant',
  'Agent tasks',
  'Weekly report',
  'Live docs',
];

export const otherNames: Readonly<Record<string, readonly string[]>> = {
  Dialog: ['modal'],
  Field: ['text input', 'number input', 'date and time input', 'search input'],
  FileField: ['file input'],
  Menu: ['dropdown'],
  Popover: ['popup'],
  SearchDialog: ['command palette'],
  Slider: ['range input'],
  TextArea: ['multi-line input'],
};
