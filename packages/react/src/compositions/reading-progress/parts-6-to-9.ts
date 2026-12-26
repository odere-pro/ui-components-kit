import type { HandbookPart } from './handbook.ts';

export const lastParts: HandbookPart[] = [
  {
    id: 'payments',
    title: 'The payments',
    lead: 'A customer must be able to pay, also when the network is down.',
    sections: [
      {
        id: 'cards',
        title: 'Cards and phones',
        text: [
          'Order the card reader six weeks before the first day. The bank needs four weeks for a new address, and nobody can make it go faster.',
          'Test a payment, a return and a payment that you stop in the middle. Do each test with a card and with a phone. Then make sure that the three lines are in the report of the day.',
        ],
      },
      {
        id: 'no-network',
        title: 'A day with no network',
        text: [
          'The reader keeps up to 50 payments when the network is down, and sends them later. Each payment has a limit of 500 kronor. Print this rule, and put it under the till.',
        ],
      },
    ],
  },
  {
    id: 'week',
    title: 'The first week',
    lead: 'Open on a Thursday. You then have one quiet day before the full ones.',
    sections: [
      {
        id: 'before',
        title: 'The day before',
        text: [
          'Do a full day with no customers. Open the door, sell ten products to each other, take one of them back, and close the store. Write down each thing that takes too long.',
          'Clean the floor last. Then lock the door and go home at a normal time, because the next days are long.',
        ],
      },
      {
        id: 'days',
        title: 'The first days',
        text: [
          'Have one more person than the plan says, from Thursday to Sunday. This person has no task at the till. They answer questions, fill the shelves and give the others a break.',
          'Meet for ten minutes each evening. Ask two questions: what did a customer ask for that we did not have, and what did we do two times? Change one thing for the next day, not five.',
        ],
      },
    ],
  },
  {
    id: 'reports',
    title: 'The reports',
    lead: 'Three numbers tell you how the store goes. Look at them each Monday.',
    sections: [
      {
        id: 'numbers',
        title: 'The three numbers',
        text: [
          'The first number is the sales of the week. The second is the number of customers who buy something, out of each 100 who come in. The third is the number of products that you had to say no to, because they were not there.',
          'One week says little. Compare four weeks with the four weeks before, and write one sentence about the reason for each change.',
        ],
      },
    ],
  },
  {
    id: 'questions',
    title: 'Questions',
    lead: 'Who to ask, and what to have ready.',
    sections: [
      {
        id: 'ask',
        title: 'Who to ask',
        text: [
          'Ask the team of the web shop about the app and the reports. Ask the finance team about the contract and the payments. Have the number of your store ready: it is on the sign of the door.',
        ],
      },
    ],
  },
];
