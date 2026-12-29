import Disclosure from '@odere-pro/ui-components-kit-react/Disclosure';

export default function DisclosureExample() {
  return (
    <>
      <p>The store sold for 48 200 kr today.</p>
      <Disclosure label="How the total is counted">
        <p>
          The total is the sum of each paid order of the day. An order that came back does not
          count.
        </p>
      </Disclosure>
    </>
  );
}
