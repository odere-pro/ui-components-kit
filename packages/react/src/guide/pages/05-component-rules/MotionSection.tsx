'use client';

import './motion.css';
import Button from '../../../components/Button/Button.tsx';
import Checkbox from '../../../components/Checkbox/Checkbox.tsx';
import List from '../../../components/List/List.tsx';
import Menu from '../../../components/Menu/Menu.tsx';
import ProgressLog from '../../../components/ProgressLog/ProgressLog.tsx';
import Toast from '../../../components/Toast/Toast.tsx';
import KitSection from '../../kit/KitSection.tsx';
import MotionDemo from './MotionDemo.tsx';
import { doneSteps, menuItems, oneStep, workingSteps } from './part-data.ts';
import { bindMotion } from './motion.ts';
import { useRoot, useShown } from '../../../use-root.ts';

const lines = Array.from({ length: 24 }, (_, index) => index + 1);
const saved = 'The report is saved.';

export default function MotionSection() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindMotion);
  return (
    <KitSection
      id="motion"
      title="Motion"
      text="Motion is short, and it only shows what changed. Press a button to play each one again."
    >
      <div className="rules-motions" data-motion-area="" ref={ref}>
        <div data-motion-reduced="">
          <Checkbox label="Play them with reduced motion" name="reduced-motion" />
        </div>
        <p className="rules-system">
          Your system asks for reduced motion now, so nothing on this page moves.
        </p>
        <MotionDemo
          title="A control changes its colour"
          use="For hover and press, on buttons, links and rows that open."
          reduced="The colour changes at once."
          duration="duration.hover"
          play="hover"
          playLabel="Play the hover"
        >
          <div className="rules-motion-list">
            <Button label="Cancel" />
            <ProgressLog {...oneStep} label="A step that opens" steps={doneSteps} />
          </div>
        </MotionDemo>
        <MotionDemo
          title="New content comes in"
          use="For a new message, a Dialog and a Toast. It rises a little and gets clear. When you close it, it goes at once."
          reduced="It is there at once."
          duration="duration.enter"
          play="toast"
          playLabel="Play the Toast"
        >
          <Toast message={saved} data-message={saved} closeLabel="Close" />
        </MotionDemo>
        <MotionDemo
          title="A Menu opens"
          use="It grows out of its button, so that you see where it comes from. It closes at once."
          reduced="It opens at once."
          duration="duration.menu"
        >
          <Menu label="Open the Menu" items={menuItems} />
        </MotionDemo>
        <MotionDemo
          title="An agent works"
          use="A light band moves 1 time over the text of a new step. Use this for an agent, and no spinner."
          reduced="The text stands still."
          duration="duration.working"
          play="working"
          playLabel="Play the working text"
        >
          <ProgressLog {...oneStep} state="working" label="The step now" steps={workingSteps} />
        </MotionDemo>
        <MotionDemo
          title="The view scrolls to a place"
          use="For a link to a place on the same page. The thin scrollbar gets stronger when you point at the list."
          reduced="The view jumps to the place."
          play="scroll"
          playLabel="Scroll the list"
        >
          <div
            className="rules-log"
            data-scroll=""
            role="group"
            tabIndex={0}
            aria-label="Log of the run"
          >
            {lines.map((line) => (
              <p key={line}>
                Step {line}: read store {line}
              </p>
            ))}
          </div>
        </MotionDemo>
      </div>
      <List
        itemsContent={
          <>
            <li>A new page replaces the old one at once, with no motion.</li>
            <li>
              The coloured line around a control while an agent works on it is on the page Agents.
            </li>
            <li>
              The components obey the system setting for reduced motion. If you write your own
              animation, stop it in <code>@media (prefers-reduced-motion: reduce)</code>.
            </li>
          </>
        }
      />
    </KitSection>
  );
}
