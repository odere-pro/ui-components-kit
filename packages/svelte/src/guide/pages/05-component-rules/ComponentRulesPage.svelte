<script lang="ts">
  import KitPage from '../../kit/KitPage.svelte';
  import CornerSection from './CornerSection.svelte';
  import BorderSection from './BorderSection.svelte';
  import MotionSection from './MotionSection.svelte';
  import PaddingSection from './PaddingSection.svelte';
  import PartsSection from './PartsSection.svelte';
  import PressSection from './PressSection.svelte';
  import StatesSection from './StatesSection.svelte';

  const sections = [
    { id: 'padding', title: 'Padding' },
    { id: 'parts', title: 'The numbers of each component' },
    { id: 'borders', title: 'Borders' },
    { id: 'corners', title: 'Corners' },
    { id: 'states', title: 'States' },
    { id: 'press', title: 'Mouse and keyboard' },
    { id: 'motion', title: 'Motion' },
  ];
</script>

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
  {sections}
>
  <PaddingSection />
  <PartsSection />
  <BorderSection />
  <CornerSection />
  <StatesSection />
  <PressSection />
  <MotionSection />
</KitPage>
