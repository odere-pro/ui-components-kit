export const entries = [
  { value: 'profile', label: 'Your profile', icon: 'person' },
  { value: 'settings', label: 'Settings', icon: 'settings' },
  { value: 'help', label: 'Help', icon: 'question_circle' },
  { value: 'sign-out', label: 'Sign out', icon: 'lock_closed' },
];

export const links = [
  { label: 'Orders', href: '#page-orders', current: true },
  { label: 'Deliveries', href: '#page-deliveries' },
  { label: 'Reports', href: '#page-reports' },
];

const back = 'Back to the orders';

export const pages: { id: string; title: string; text: string; back?: string }[] = [
  {
    id: 'orders',
    title: 'Orders of today',
    text: '14 orders wait for a delivery. The first one leaves at 13:00.',
  },
  {
    id: 'deliveries',
    title: 'Deliveries of today',
    text: '3 deliveries leave today. The first one goes to Malmö at 13:00.',
  },
  {
    id: 'reports',
    title: 'Reports',
    text: 'The last weekly report came on Monday. No store has fewer orders than the week before.',
  },
  {
    id: 'profile',
    title: 'Your profile',
    text: 'You work in the store Södermalm. You can change the orders of this store.',
    back,
  },
  {
    id: 'settings',
    title: 'Settings',
    text: 'The weekly report comes each Monday at 08:00, in Swedish.',
    back,
  },
  {
    id: 'help',
    title: 'Help',
    text: 'The team of the web shop answers from 08:00 to 17:00 on each workday.',
    back,
  },
  {
    id: 'sign-out',
    title: 'You are signed out',
    text: 'The changes of today are saved. Sign in again to go on with the orders.',
    back: 'Sign in again',
  },
];
