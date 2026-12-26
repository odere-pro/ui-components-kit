import './motion.css';
import type { ReactNode } from 'react';
import Button from '../../../components/Button/Button.tsx';
import KitCopy from '../../kit/KitCopy.tsx';
import { cssVariable } from '../../kit/tokens.ts';
import { timeOf } from './part-data.ts';

type Props = {
  title: string;
  use: string;
  reduced: string;
  play?: 'hover' | 'toast' | 'working' | 'scroll';
  playLabel?: string;
  duration?: string;
  children: ReactNode;
};

export default function MotionDemo({
  title,
  use,
  reduced,
  play,
  playLabel,
  duration,
  children,
}: Props) {
  return (
    <div className="rules-motion" data-motion={play}>
      <div data-motion-box="">{children}</div>
      <div>
        <h3>{title}</h3>
        <p>{use}</p>
        <dl>
          <div>
            <dt>Time</dt>
            <dd>{duration === undefined ? 'The browser decides' : timeOf(duration)}</dd>
          </div>
          <div>
            <dt>Reduced motion</dt>
            <dd>{reduced}</dd>
          </div>
        </dl>
        <div className="kit-row">
          {playLabel !== undefined && (
            <div data-motion-play="">
              <Button label={playLabel} />
            </div>
          )}
          {duration !== undefined && (
            <KitCopy value={cssVariable(duration)} label="Copy the time" />
          )}
        </div>
      </div>
    </div>
  );
}
