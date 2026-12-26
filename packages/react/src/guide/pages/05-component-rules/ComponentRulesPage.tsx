import KitPage from '../../kit/KitPage.tsx';
import CornerSection from './CornerSection.tsx';
import BorderSection from './BorderSection.tsx';
import MotionSection from './MotionSection.tsx';
import PaddingSection from './PaddingSection.tsx';
import PartsSection from './PartsSection.tsx';
import PressSection from './PressSection.tsx';
import StatesSection from './StatesSection.tsx';

const sections = [
  { id: 'padding', title: 'Padding' },
  { id: 'parts', title: 'The numbers of each component' },
  { id: 'borders', title: 'Borders' },
  { id: 'corners', title: 'Corners' },
  { id: 'states', title: 'States' },
  { id: 'press', title: 'Mouse and keyboard' },
  { id: 'motion', title: 'Motion' },
];

export default function ComponentRulesPage() {
  return (
    <KitPage
      title="Component rules"
      goal="Give a component the right space, edges, corners, states and motion, and read each number from the live component."
      words={[
        'seal',
        'quiet-button',
        'chip',
        'badge',
        'dialog',
        'padding',
        'gap',
        'border',
        'corner-radius',
        'state',
        'focus-ring',
        'reduced-motion',
      ]}
      sections={sections}
    >
      <PaddingSection />
      <PartsSection />
      <BorderSection />
      <CornerSection />
      <StatesSection />
      <PressSection />
      <MotionSection />
    </KitPage>
  );
}
