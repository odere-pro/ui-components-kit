'use client';

import ModeSwitch from '../../../components/ModeSwitch/ModeSwitch.tsx';
import PartNav from '../../../components/PartNav/PartNav.tsx';
import ProgressBar from '../../../components/ProgressBar/ProgressBar.tsx';
import Toc from '../../../components/Toc/Toc.tsx';
import { bindPartList } from './progress.ts';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  sections: { id: string; title: string }[];
};

export default function ProgressParts({ sections }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindPartList);
  const items = sections.map(({ id, title: label }) => ({ id, label }));
  const parts = items.map((item, index) => ({ ...item, number: String(index + 1) }));
  return (
    <div>
      <div className="progress-part">
        <div>
          <h3>PartNav: the list of all parts</h3>
          <p>
            The reader sees the full page as a list. The link and the number of the part in view
            have the text colour, and the other parts are muted. Here, the parts are the sections of
            this page. Press one to go there.
          </p>
          <p>
            Use it in the left column of a long page with numbered parts. Do not use it for the
            pages of an app: that is the AppNav.
          </p>
        </div>
        <div className="progress-side" data-progress-parts="" ref={ref}>
          <PartNav label="Parts, example" parts={parts} />
        </div>
      </div>
      <div className="progress-part">
        <div>
          <h3>ProgressBar: how much is read</h3>
          <p>
            The dots fill from left to right while the reader scrolls. The number next to them says
            the same in percent. The line under them can say the part, as “Part 1 of 9” in the
            example above.
          </p>
          <p>
            This bar is live: it follows this page. Use the look dotted for reading. To show how far
            a task is, set value and leave out template.
          </p>
        </div>
        <div className="progress-side">
          <ProgressBar
            className="progress-bar"
            label="Read so far"
            variant="dotted"
            value={0}
            text="0%"
            template={'{percent}%'}
          />
        </div>
      </div>
      <div className="progress-part">
        <div>
          <h3>Toc: the headings of 1 part</h3>
          <p>
            The reader jumps to a heading of the part in view. This list is live too: the line marks
            the section that you read now.
          </p>
          <p>
            Put it in the right column. Give each part its own Toc: the page shows only the one of
            the part in view. Leave it out when a part has only 1 heading.
          </p>
        </div>
        <div className="progress-side">
          <Toc label="Sections, example" part="1" items={items} />
        </div>
      </div>
      <div className="progress-part">
        <div>
          <h3>ModeSwitch: light or dark</h3>
          <p>
            A long text is easier to read when the reader can choose. The page keeps the choice for
            the next visit. Press it: this page changes.
          </p>
          <p>
            Use it 1 time on a page. In the example above, it is at the end of the left column, and
            on a phone at the end of the bar.
          </p>
        </div>
        <div className="progress-side">
          <ModeSwitch dark="Dark" light="Light" toDark="switch to dark" toLight="switch to light" />
        </div>
      </div>
    </div>
  );
}
