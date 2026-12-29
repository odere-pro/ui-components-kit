import { useState } from 'react';
import type { PagerProps } from '@odere-pro/ui-components-kit-core';
import Pager from '../Pager.tsx';

type Props = PagerProps & { ranges?: string[] };

export default function PagerPage({ ranges = [], page, range, ...pager }: Props) {
  const [chosen, setChosen] = useState<number>();
  const shown = chosen ?? page;
  return (
    <div data-pager-page="">
      <Pager
        {...pager}
        page={shown}
        range={ranges[shown - 1] ?? range}
        onChangePage={(event) => {
          if (ranges.length > 0) setChosen(event.detail.page);
        }}
      />
    </div>
  );
}
