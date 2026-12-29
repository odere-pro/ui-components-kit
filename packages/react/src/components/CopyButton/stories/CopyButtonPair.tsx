import type { CopyButtonProps } from '@odere-pro/ui-components-kit-core';
import CopyButton from '../CopyButton.tsx';

type Props = { texts: CopyButtonProps; descriptions: string[] };

export default function CopyButtonPair({ texts, descriptions }: Props) {
  return descriptions.map((description) => (
    <CopyButton key={description} {...texts} description={description}>
      <pre>
        <code>make check</code>
      </pre>
    </CopyButton>
  ));
}
