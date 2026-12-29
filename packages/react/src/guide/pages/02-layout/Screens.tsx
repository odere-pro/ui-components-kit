'use client';

import './layout.css';
import Button from '../../../components/Button/Button.tsx';
import List from '../../../components/List/List.tsx';
import { bindSwitch } from './agent-switch.ts';
import LiveScreen from './LiveScreen.tsx';
import KitValue from '../../kit/KitValue.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

const DESKTOP = 1280;
const PHONE = 390;
const app = 'guide-02-layout-screens--app-screen';

export default function Screens() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindSwitch);
  return (
    <div className="layout-screens" data-agent-switch="" ref={ref}>
      <div className="layout-switch" role="group" aria-label="What the agent does">
        <Button variant="chip" label="Agent works" value="works" pressed />
        <Button variant="chip" label="Agent idle" value="waits" pressed={false} />
      </div>
      <p>
        Press a button. While the agent works, the message box has a moving light and a stop button,
        and the list of its steps is next to it. When the agent stops, its answer and its change are
        there, and the seal button Apply is the next step. Each screen below changes with the
        button.
      </p>
      <LiveScreen story={app} label="The app screen on a desktop, 1280 px wide" width={DESKTOP} />
      <div className="layout-notes">
        <h3 className="layout-title">What changes on a phone</h3>
        <p>The code is the same. When the Frame is less than 880 px wide, it does this for you:</p>
        <List
          itemsContent={
            <>
              <li>
                The navigation column becomes a bar at the top. Its button opens the list of pages.
                The bar is glass, so the content shows through it. Give your own text in it the text
                colour, not the muted one.
              </li>
              <li>
                The title goes from <KitValue size="type.display.size" /> to{' '}
                <KitValue size="type.title.size" />.
              </li>
              <li>
                The lead goes from <KitValue size="type.lead.size" /> to{' '}
                <KitValue size="type.body.size" />.
              </li>
              <li>The large numbers sit in 2 columns.</li>
              <li>
                The space at the sides goes from <KitValue size="space.7" /> to{' '}
                <KitValue size="space.5" />.
              </li>
            </>
          }
        />
        <p>3 things are your job:</p>
        <List
          itemsContent={
            <>
              <li>
                Put an AppNav in the prop <code>left</code>, because only the AppNav folds into the
                bar. The bar cuts a longer list. Put a Toc in the prop <code>right</code>: on a
                phone it goes under the text. An app with a few pages needs no column: its AppNav is
                in <code>top</code>, as 1 line over the page.
              </li>
              <li>
                Put your own columns under each other. The chat goes above the change, because the
                user writes first and reads the result second.
              </li>
              <li>
                Take <KitValue size="space.6" named /> between the blocks, not{' '}
                <KitValue size="space.7" named />.
              </li>
            </>
          }
        />
      </div>
      <div className="layout-pair">
        <LiveScreen story={app} label="The app screen on a phone, 390 px wide" width={PHONE} />
        <LiveScreen
          story="guide-02-layout-screens--document-screen"
          label="The document on a phone, 390 px wide"
          width={PHONE}
        />
      </div>
    </div>
  );
}
