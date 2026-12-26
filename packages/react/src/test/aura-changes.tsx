import type { ReactNode } from 'react';
import * as core from '@odere-pro/ui-components-kit-core';
import AgentAura, { type AgentAuraProps } from '../components/AgentAura/AgentAura.tsx';
import Button from '../components/Button/Button.tsx';
import Checkbox from '../components/Checkbox/Checkbox.tsx';
import Field from '../components/Field/Field.tsx';

const contents = {
  button: <Button label="Write" />,
  checkbox: <Checkbox label="Run the tests" name="tests" />,
  field: <Field label="Title" name="title" />,
  seal: <Button label="Apply" seal />,
} satisfies Record<string, ReactNode>;

type Props = AgentAuraProps & { content?: keyof typeof contents };

function AuraWithContent({ content = 'button', ...props }: Props) {
  return <AgentAura {...props}>{contents[content]}</AgentAura>;
}

export const auraParts = {
  AgentAura: [AuraWithContent, core.agentAura.fixtures.default],
} as const;
