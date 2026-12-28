export default function ColouredCode() {
  return (
    <pre>
      <code>
        <span data-code="comment"># Check one spec</span>
        {'\nmake spec one '}
        <span data-code="name">NAME</span>=<span data-code="string">&quot;Badge&quot;</span>{' '}
        <span data-code="option">--quiet</span>
      </code>
    </pre>
  );
}
