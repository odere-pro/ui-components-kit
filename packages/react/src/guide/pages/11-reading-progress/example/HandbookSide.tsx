'use client';

import type { MouseEvent } from 'react';
import { popoverPanel } from '@odere-pro/ui-components-kit-core';
import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../../../Icon.tsx';
import ModeSwitch from '../../../../components/ModeSwitch/ModeSwitch.tsx';
import PartNav from '../../../../components/PartNav/PartNav.tsx';
import Popover from '../../../../components/Popover/Popover.tsx';
import ProgressBar from '../../../../components/ProgressBar/ProgressBar.tsx';

type Props = {
  parts: { id: string; number: string; label: string }[];
};

const template = 'Part {part} of {total}';

const closeAfterLink = (event: MouseEvent<HTMLElement>) => {
  if (event.target instanceof Element && event.target.closest('a'))
    popoverPanel.closePopover(event.currentTarget);
};

const styles = `
  .handbook-side {
    display: grid;
    gap: var(--ui-space-5);
  }

  .handbook-side > :last-child {
    justify-self: start;
  }

  .handbook-side > .phone {
    display: none;
    margin: 0;
  }

  @container ui-frame (width < 880px) {
    .handbook-side {
      grid-template-columns: auto 1fr auto;
      align-items: center;
      inline-size: 100%;
    }

    .handbook-side > .phone {
      display: block;
    }

    .handbook-side > .wide {
      display: none;
    }
  }
`;

export default function HandbookSide({ parts }: Props) {
  const first = `Part 1 of ${parts.length}`;
  return (
    <div className="handbook-side">
      <style href="handbook-side" precedence="medium">
        {styles}
      </style>
      <div className="phone">
        <Popover
          label="Parts"
          iconAlone
          icon={<Icon svg={textBulletListLtr16} />}
          onClick={closeAfterLink}
        >
          <PartNav label="Parts of the handbook" parts={parts} />
        </Popover>
      </div>
      <p className="phone" data-ui-counter="" data-text={template}>
        {first}
      </p>
      <div className="wide">
        <PartNav label="Parts" parts={parts} />
      </div>
      <div className="wide">
        <ProgressBar
          label="Read so far"
          variant="dotted"
          value={0}
          text="0%"
          template="{percent}%"
          detail={first}
          detailTemplate={template}
        />
      </div>
      <ModeSwitch dark="Dark" light="Light" toDark="switch to dark" toLight="switch to light" />
    </div>
  );
}
