import Button from '../../Button/Button.tsx';

export default function CardActions({ labels }: { labels: string[] }) {
  return labels.map((label) => <Button key={label} label={label} />);
}
