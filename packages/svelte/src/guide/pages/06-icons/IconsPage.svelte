<script lang="ts">
  import {
    arrowUndo16,
    copy16,
    delete16,
    edit16,
    iconSizes,
    play16,
    play20,
  } from '@odere-pro/ui-components-kit-icons';
  import AppNav from '../../../components/AppNav/AppNav.svelte';
  import Button from '../../../components/Button/Button.svelte';
  import List from '../../../components/List/List.svelte';
  import KitPage from '../../kit/KitPage.svelte';
  import KitRule from '../../kit/KitRule.svelte';
  import KitSection from '../../kit/KitSection.svelte';
  import KitValue from '../../kit/KitValue.svelte';
  import IconSet from './IconSet.svelte';
  import PageCode from './PageCode.svelte';
  import { menuCode, slotCode } from './icon-code.ts';

  const sections = [
    { id: 'find', title: 'Find an icon' },
    { id: 'sizes', title: 'Choose the size' },
    { id: 'names', title: 'Give it a name' },
    { id: 'code', title: 'Use it in your code' },
  ];
  const pages = [
    { label: 'Runs', href: '#sizes', icon: 'play', current: true },
    { label: 'Files', href: '#sizes', icon: 'folder' },
    { label: 'Settings', href: '#sizes', icon: 'settings' },
  ];
</script>

<KitPage
  title="Icons"
  goal="Find the icon for a job, put it in at the right size, and give it a name that a screen reader can say."
  words={['accessible-name', 'icon-name', 'large-button']}
  {sections}
>
  <KitSection
    id="find"
    title="Find an icon"
    text="Each icon has 1 job, so it means the same on each screen. Look for the job, then click the name to copy it."
  >
    <IconSet />
  </KitSection>
  <KitSection
    id="sizes"
    title="Choose the size"
    text="An icon has 2 sizes. Each size is its own drawing, so its thin lines stay sharp."
  >
    <div class="icons-sizes">
      <div>
        <h3>{iconSizes.sm} px, next to a text</h3>
        <p>In a normal button, in a field and in a menu entry.</p>
        <div class="icons-row">
          <Button label="Edit">{@html edit16}</Button><Button label="Undo">
            {@html arrowUndo16}
          </Button>
        </div>
      </div>
      <div>
        <h3>{iconSizes.md} px, where the icon leads</h3>
        <p>In a large button and in the page list at the side of an app.</p>
        <Button label="Start a run" large>{@html play20}</Button>
        <div class="icons-side">
          <AppNav label="Pages of the example" menuLabel="List of pages" items={pages} />
        </div>
      </div>
    </div>
    <KitRule
      title="Do not scale an icon"
      text="A scaled icon gets lines that are too thick, and it pushes the text away. Import the drawing of the right size."
      use={`The ${iconSizes.sm} px drawing in a normal button.`}
      avoid="The same drawing, made larger with CSS."
    >
      {#snippet useExample()}
        <Button label="Delete" inert>{@html delete16}</Button>
      {/snippet}
      {#snippet avoidExample()}
        <div class="icons-scaled" inert>
          <Button label="Delete">{@html delete16}</Button>
        </div>
      {/snippet}
    </KitRule>
  </KitSection>
  <KitSection
    id="names"
    title="Give it a name"
    text="A screen reader cannot say a drawing. Each button needs a text, also an icon alone."
  >
    <KitRule
      title="Icon and text first"
      text="An icon with a text is the clearest button. Use an icon alone only where the space is small and the icon is well known, such as copy or close."
      use="The text says what happens. The icon helps the eye to find it."
      avoid="3 icons that the user must guess."
    >
      {#snippet useExample()}
        <div class="icons-row" inert>
          <Button label="Run again">{@html play16}</Button><Button label="Edit">
            {@html edit16}
          </Button>
        </div>
      {/snippet}
      {#snippet avoidExample()}
        <div class="icons-row" inert>
          <Button label="Run again" iconAlone>{@html play16}</Button><Button label="Edit" iconAlone>
            {@html edit16}
          </Button><Button label="Undo" iconAlone>{@html arrowUndo16}</Button>
        </div>
      {/snippet}
    </KitRule>
    <KitRule
      title="An icon alone still has a label"
      text="Set the prop iconAlone, and keep the prop label. The eye does not see the label, but it is the accessible name of the button."
      use={'label="Copy the link" iconAlone'}
      avoid="A button that you write yourself, with only an icon in it."
    >
      {#snippet useExample()}
        <div class="icons-spoken">
          <Button label="Copy the link" iconAlone inert>{@html copy16}</Button>
          <p>The screen reader says: “Copy the link, button”</p>
        </div>
      {/snippet}
      {#snippet avoidExample()}
        <div class="icons-spoken">
          <span class="ui-button" data-icon-alone aria-hidden="true">{@html copy16}</span>
          <p>The screen reader says: “Button”</p>
        </div>
      {/snippet}
    </KitRule>
  </KitSection>
  <KitSection id="code" title="Use it in your code">
    <p>
      To put an icon in a button, import its drawing. The import is the icon name in camelCase, then
      the size: <code>share_ios</code> gives <code>shareIos16</code> and <code>shareIos20</code>.
    </p>
    <PageCode code={slotCode} what="the code of a button with an icon" />
    <p>A Menu and an AppNav take the icon name itself, as you copied it. They pick the size.</p>
    <PageCode code={menuCode} what="the code of a menu with icons" />
    <List>
      {#snippet itemsContent()}
        <li>
          The button puts <KitValue size="space.3" /> between the icon and its text, or
          <KitValue size="space.4" /> when it is large. Do not add a space yourself.
        </li>
        <li>An icon takes its colour from the text around it. Do not give it a colour.</li>
        <li>
          The drawings hide themselves from a screen reader, so it does not say the same thing 2
          times.
        </li>
      {/snippet}
    </List>
  </KitSection>
</KitPage>
