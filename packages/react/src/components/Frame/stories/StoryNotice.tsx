type Props = { rows: number };

export default function StoryNotice({ rows }: Props) {
  return (
    <>
      <div
        data-story-notice=""
        style={{
          position: 'sticky',
          zIndex: 2,
          insetBlockStart: 0,
          marginInline: 'calc(-1 * var(--ui-space-7)) 0',
          padding: 'var(--ui-space-4) var(--ui-space-7)',
          background: 'var(--ui-color-surface)',
        }}
      >
        <span>The store is closed on Monday.</span>
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <p key={i}>{`Order ${i + 1}`}</p>
      ))}
    </>
  );
}
