import { add16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../../Icon.tsx';
import Button from '../Button.tsx';

export default function ButtonOpen() {
  return (
    <div>
      <Button label="Filters" aria-expanded="false">
        <Icon svg={add16} />
      </Button>
      <Button label="Columns" aria-expanded="true">
        <Icon svg={add16} />
      </Button>
    </div>
  );
}
