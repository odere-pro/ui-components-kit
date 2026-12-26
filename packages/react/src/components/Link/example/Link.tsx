import Link from '@odere-pro/ui-components-kit-react/Link';

export default function LinkExample() {
  return (
    <>
      <p>
        A run stops at the first error.{' '}
        <Link href="/guides/runs/" label="Read the guide of the runs" />
      </p>
      <p>
        <Link
          href="https://example.org/"
          label="The site of the store system"
          external
          externalHint="(opens in a new tab)"
        />
      </p>
      <p>
        <Link
          href="/guides/check/"
          label="How make check works"
          labelContent={
            <>
              How <code>make check</code> works
            </>
          }
        />
      </p>
    </>
  );
}
