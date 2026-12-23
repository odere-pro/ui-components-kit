import type { HandbookPart } from './handbook.ts';

export const firstParts: HandbookPart[] = [
  {
    id: 'place',
    title: 'The place',
    lead: 'Choose a street where people walk, not a street where they drive past.',
    sections: [
      {
        id: 'count',
        title: 'Count the people',
        text: [
          'Stand in front of the door on a Tuesday, a Friday and a Saturday. Count the people who walk past in one hour, at 12:00 and at 17:00. Write each number down, with the weather of the day.',
          'A store needs about 400 people an hour on a Saturday. With less than 250, the rent must be low, or the store must have a product that people travel for. A number from the owner of the house is not a count. Do the count yourself, because you also see where the people come from and which side of the street they use.',
          'Look at the stores on both sides. A bakery, a pharmacy or a food store brings the same people each week. An empty store next door brings nobody, and it often stays empty for a year.',
        ],
      },
      {
        id: 'room',
        title: 'Measure the room',
        text: [
          'Our smallest store has 60 square metres for the customers and 15 square metres for the stock. Measure the two rooms, and also the door: a pallet is 120 centimetres wide.',
          'Ask for the drawing of the electricity. The lamps and the till need 16 ampere, and an old house often gives less. New cables take six weeks, so ask before you sign the contract.',
        ],
      },
    ],
  },
  {
    id: 'contract',
    title: 'The contract',
    lead: 'The rent is one number of many. Read the pages about the end first.',
    sections: [
      {
        id: 'time',
        title: 'The time',
        text: [
          'Ask for three years, with the right to stay for three more. A contract of one year is cheap to leave, but the owner can give the place to somebody else when the store goes well.',
          'Write the last day on which you can say no in the calendar of the store. It is often nine months before the end. After that day, the contract goes on by itself.',
        ],
      },
      {
        id: 'cost',
        title: 'The full cost',
        text: [
          'Add the heating, the water, the waste, the tax of the house and the sign on the wall. In our stores these are about one fifth of the rent. Ask for the bills of the last year, not for a guess.',
          'The rent can be 12 percent of the sales, and not more. If the plan needs 15 percent, choose a smaller room. Do not plan for higher sales to make the number fit.',
        ],
      },
    ],
  },
  {
    id: 'plan',
    title: 'The plan of the room',
    lead: 'A customer turns right, walks slowly and looks at the height of the eyes.',
    sections: [
      {
        id: 'path',
        title: 'The path of the customer',
        text: [
          'Leave the first two metres after the door empty. People need this space to look around, and they do not see a product that stands there.',
          'Put the new products on the right side, at the height of the eyes. Put the products that people already know at the back. Then each customer walks through the full room, and sees the new products two times.',
          'A path is 120 centimetres wide, so two people can pass, and so can a wheelchair or a pram. Test it: push an empty pram from the door to the till and back. Move each shelf that you touch.',
        ],
      },
      {
        id: 'till',
        title: 'The till',
        text: [
          'The till stands on the left side of the door, with a view of the full room. The person at the till can say hello to each customer, and that is also the best way to stop theft.',
          'Keep one metre of free table next to the till. A customer puts a bag there, and you pack the products there. Do not fill it with small products.',
        ],
      },
      {
        id: 'light',
        title: 'The light',
        text: [
          'Use one warm lamp for each two metres of shelf, and point it at the products, not at the floor. Go out on the street in the evening and look in through the window. If you see the lamps before the products, turn the lamps.',
        ],
      },
    ],
  },
  {
    id: 'team',
    title: 'The team',
    lead: 'Four people can open a small store. Two of them must know our tills.',
    sections: [
      {
        id: 'find',
        title: 'Find the people',
        text: [
          'Start eight weeks before the first day. Ask the teams of the other stores first, because one person who already works for us saves two weeks of teaching.',
          'Meet each new person in a store that is open, not in an office. Let them help one customer. You learn more from these five minutes than from an hour of questions.',
        ],
      },
      {
        id: 'teach',
        title: 'Teach the work',
        text: [
          'Each new person works two weeks in another store. In the first week they learn the till, the returns and the stock list. In the second week they close the store in the evening, with an experienced person next to them.',
          'Write the name of the teacher in the plan. When nobody has the job, nobody does it.',
        ],
      },
    ],
  },
  {
    id: 'stock',
    title: 'The first stock',
    lead: 'Order less than you want, and order it again after one week.',
    sections: [
      {
        id: 'first-order',
        title: 'The first order',
        text: [
          'Take the list of the store that is most like yours, and order 70 percent of it. The first week shows what the street wants, and it is always different from the list.',
          'Order the products in three deliveries: two weeks, one week and two days before the first day. One big delivery fills the room, and then nobody can build the shelves.',
        ],
      },
      {
        id: 'count-stock',
        title: 'Count the stock',
        text: [
          'Count each delivery when it comes, and write the number in the app before you put a product on a shelf. A mistake costs one minute on the first day and an afternoon after one month.',
          'The app sends a message when a product has less than 10 pieces. Leave this number as it is for the first month, and change it for each product when you know the sales of a normal week.',
        ],
      },
    ],
  },
];
