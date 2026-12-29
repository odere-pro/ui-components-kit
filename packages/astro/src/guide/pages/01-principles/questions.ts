const page = (name: string): string => `./?path=/story/guide-${name}--page`;

export const pages = [
  {
    title: '2 Layout',
    href: page('02-layout'),
    questions: [
      'Which layout do I start from?',
      'How much space goes between 2 cards?',
      'What does my screen look like on a phone?',
    ],
  },
  {
    title: '3 Fonts',
    href: page('03-fonts'),
    questions: ['How large is this title?', 'When does a text have capitals or the code font?'],
  },
  {
    title: '4 Colour',
    href: page('04-colour'),
    questions: ['Which button gets the seal?', 'Can people read this text on this background?'],
  },
  {
    title: '5 Component rules',
    href: page('05-component-rules'),
    questions: [
      'How high is a button, and how round is a card?',
      'What changes when I point at a control, press it or give it the focus?',
    ],
  },
  {
    title: '6 Icons',
    href: page('06-icons'),
    questions: ['Which icon means "open" or "error"?', 'What is the name of this icon in code?'],
  },
  {
    title: '7 Images',
    href: page('07-images'),
    questions: ['What does a picture need next to it?'],
  },
  {
    title: '8 Charts',
    href: page('08-charts'),
    questions: ['Which chart answers my question?'],
  },
  {
    title: '9 Agents',
    href: page('09-agents'),
    questions: [
      'How do I show that an agent works?',
      'How does the user apply or discard a change?',
    ],
  },
  {
    title: '10 Forms',
    href: page('10-forms'),
    questions: ['Where do the help and the error of a field go?'],
  },
  {
    title: '11 Reading progress',
    href: page('11-reading-progress'),
    questions: ['How does the reader know where they are in a long text?'],
  },
  {
    title: '12 Choose by need',
    href: page('12-choose-by-need'),
    questions: ['Which component fits what the user wants to do?'],
  },
] as const;
