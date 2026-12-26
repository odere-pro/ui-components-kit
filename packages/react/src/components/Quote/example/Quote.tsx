import Quote from '@odere-pro/ui-components-kit-react/Quote';

export default function QuoteExample() {
  return (
    <>
      <p>The rules of the store say:</p>
      <Quote text="Count only the open orders, and leave out the late ones." />

      <p>The manual gives 2 rules:</p>
      <Quote>
        <p>Close the door at 18:00.</p>
        <p>Turn on the alarm.</p>
      </Quote>
    </>
  );
}
