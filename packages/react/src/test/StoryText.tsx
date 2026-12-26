type Props = { paragraphs: string[] };

export default function StoryText({ paragraphs }: Props) {
  return paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>);
}
