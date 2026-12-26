'use client';

import './progress.css';
import Link from '../../../components/Link/Link.tsx';
import { bindExample } from './progress.ts';
import { exampleId } from './progress-data.ts';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  title: string;
  phone?: boolean;
};

export default function ProgressExample({ title, phone = false }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindExample);
  return (
    <div
      className="progress-example"
      data-progress-example=""
      data-phone={phone ? '' : undefined}
      ref={ref}
    >
      <iframe title={title} loading="lazy" />
      {!phone && (
        <Link
          href={`iframe.html?id=${exampleId}&viewMode=story`}
          label="Open the example alone, with the full width"
        />
      )}
    </div>
  );
}
