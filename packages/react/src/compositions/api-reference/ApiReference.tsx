import Example from '../shared/Example.tsx';
import ApiReferenceContent from './ApiReferenceContent.tsx';

type Props = { hasApi?: boolean };

export default function ApiReference(props: Props) {
  return (
    <Example name="api-reference">
      <ApiReferenceContent {...props} />
    </Example>
  );
}
