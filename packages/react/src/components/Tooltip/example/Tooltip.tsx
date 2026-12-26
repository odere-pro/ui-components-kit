import { copy16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import Tooltip from '@odere-pro/ui-components-kit-react/Tooltip';

export default function TooltipExample() {
  return (
    <Tooltip text="Copies the link of this run">
      <Button label="Copy" iconAlone>
        <Icon svg={copy16} />
      </Button>
    </Tooltip>
  );
}
