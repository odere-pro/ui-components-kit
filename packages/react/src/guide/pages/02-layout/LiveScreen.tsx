'use client';

import './live-screen.css';
import Link from '../../../components/Link/Link.tsx';
import { bindLiveScreen } from './live-screen.ts';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  story: string;
  label: string;
  width: number;
  phoneWidth?: number;
};

export default function LiveScreen({ story, label, width, phoneWidth = width }: Props) {
  const { root, ref } = useRoot<HTMLElement>();
  useShown(root, bindLiveScreen, story);
  const href = `./?path=/story/${story}`;
  return (
    <figure
      className="live-screen"
      data-live-screen={story}
      data-width={width}
      data-phone-width={phoneWidth}
      ref={ref}
    >
      <div data-window="" inert>
        <iframe title={label} loading="lazy" width={width} />
      </div>
      <figcaption>
        <span>{label}</span>
        <Link href={href} label="Open it alone" target="_top" />
      </figcaption>
    </figure>
  );
}
