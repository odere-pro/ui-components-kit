type NoticeProps = { text: string; level: 'info' | 'error' };

export function Notice({ text, level }: NoticeProps) {
  return <p role={level === 'error' ? 'alert' : 'status'}>{text}</p>;
}
