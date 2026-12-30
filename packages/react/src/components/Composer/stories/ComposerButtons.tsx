import { add16, mic16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../../Icon.tsx';
import AgentAura from '../../AgentAura/AgentAura.tsx';
import Button from '../../Button/Button.tsx';
import Menu from '../../Menu/Menu.tsx';
import Composer from '../Composer.tsx';
import { add, listens, talk } from './talk.ts';

const buttons = (
  <>
    <Menu {...add} iconAlone icon={<Icon svg={add16} />} />
    <AgentAura stateLabel={listens} working>
      <Button label="Speak" iconAlone value="stop">
        <Icon svg={mic16} />
      </Button>
    </AgentAura>
  </>
);

export default function ComposerButtons() {
  return (
    <div data-story-page="" style={{ padding: '34px' }}>
      <Composer {...talk} buttonsContent={buttons} />
    </div>
  );
}
