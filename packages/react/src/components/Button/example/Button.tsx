'use client';

import { add16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export default function ButtonExample() {
  return (
    <>
      <Button label="Save the report" seal onClick={() => console.log('Save the report here')} />{' '}
      <Button label="Add a store">
        <Icon svg={add16} />
      </Button>{' '}
      <Button label="Add a store" iconAlone>
        <Icon svg={add16} />
      </Button>
    </>
  );
}
