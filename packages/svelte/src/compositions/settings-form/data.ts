export const pages = [
  { label: 'Orders', href: '#orders', icon: 'document' },
  { label: 'Stores', href: '#stores', icon: 'home' },
  { label: 'Reports', href: '#reports', icon: 'data_bar_vertical' },
  { label: 'Settings', href: '#settings', icon: 'settings', current: true },
];

export const languages = [
  { value: 'sv', label: 'Swedish' },
  { value: 'en', label: 'English' },
  { value: 'fi', label: 'Finnish' },
];

export const days = [
  { value: 'monday', label: 'Monday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'friday', label: 'Friday' },
];

export const readers = [
  { value: 'managers', label: 'The managers of the stores' },
  { value: 'buyers', label: 'The buyers' },
  { value: 'finance', label: 'The finance team' },
];

export const savedReaders = ['managers', 'buyers'];

export const checked = ['store-name', 'web', 'report-name'];
