import Disclosure from '../Disclosure.tsx';

const questions = [
  ['When does the store send an order?', 'On the day that the customer pays for it.'],
  ['Who pays for a return?', 'The store pays when the product has a fault.'],
  ['How long can a customer wait with a return?', '30 days from the day of the delivery.'],
] as const;

export default function DisclosureGroup() {
  return (
    <div style={{ display: 'grid', gap: 'var(--ui-space-3)' }}>
      {questions.map(([label, answer]) => (
        <Disclosure key={label} label={label} name="questions">
          <p>{answer}</p>
        </Disclosure>
      ))}
    </div>
  );
}
