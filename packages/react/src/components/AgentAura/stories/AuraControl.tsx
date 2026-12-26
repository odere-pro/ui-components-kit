import type { CSSProperties } from 'react';
import { useRoot, useShown } from '../../../use-root.ts';
import Button from '../../Button/Button.tsx';
import ButtonGroup from '../../ButtonGroup/ButtonGroup.tsx';
import AgentAura from '../AgentAura.tsx';
import { bindAuraControl } from './aura-control.ts';
import { auraControls, type AuraControlName } from './aura-controls.ts';
import AuraControlPart from './AuraControlPart.tsx';

type Props = { control: AuraControlName };

const page: CSSProperties = {
  display: 'grid',
  gap: 'var(--ui-space-6)',
  maxInlineSize: 400,
  padding: 'var(--ui-space-5)',
};

export default function AuraControl({ control }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindAuraControl);
  const { state, disables } = auraControls[control];
  const places = disables ? ['enabled', 'disabled'] : ['enabled'];
  return (
    <div
      ref={ref}
      className="aura-control"
      style={page}
      data-aura-control={control}
      data-state={state}
    >
      <div data-switches="">
        <ButtonGroup label="State of the control">
          <Button label="Agent works" value="working" pressed />
          <Button label="Focus" value="focus" pressed={false} />
          {disables && <Button label="Disabled" value="disabled" pressed={false} />}
        </ButtonGroup>
      </div>
      {places.map((place) => (
        <div key={place} data-place={place} hidden={place === 'disabled'}>
          {control === 'Composer' ? (
            <AuraControlPart control={control} />
          ) : (
            <AgentAura stateLabel={state} working>
              <AuraControlPart control={control} disabled={place === 'disabled'} />
            </AgentAura>
          )}
        </div>
      ))}
      {control !== 'Composer' && (
        <p data-words="" style={{ margin: 0, color: 'var(--ui-color-muted)' }}>
          {state}
        </p>
      )}
    </div>
  );
}
