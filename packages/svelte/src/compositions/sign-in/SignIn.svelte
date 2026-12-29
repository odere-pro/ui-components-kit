<script lang="ts">
  import '@odere-pro/ui-components-kit-css/theme.css';
  import '../shared/example.css';
  import './sign-in.css';
  import Button from '../../components/Button/Button.svelte';
  import Card from '../../components/Card/Card.svelte';
  import ErrorNote from '../../components/ErrorNote/ErrorNote.svelte';
  import Field from '../../components/Field/Field.svelte';
  import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { answerAfter } from '../shared/fake-server.ts';
  import { signIn } from './sign-in.ts';

  const bind = signIn(answerAfter(1));
</script>

<main class="sign-in" data-example="sign-in" {@attach whileShown(bind)}>
  <h1 class="sign-in-app"><VisuallyHidden text="Store orders" /></h1>
  <Card label="Store orders" title="Sign in" level={2} data-step="form">
    <form class="sign-in-form" method="post" novalidate>
      <div role="alert">
        <ErrorNote
          errorLabel="Error."
          message="The store number and the password do not go together. Write the password again."
          data-error
          hidden
        />
      </div>
      <Field
        name="store"
        label="Store number (required)"
        help="The number on the door sign, such as 14"
        autocomplete="username"
        invalidLabel="Invalid."
        required
      />
      <Field
        name="password"
        label="Password (required)"
        type="password"
        autocomplete="current-password"
        invalidLabel="Invalid."
        required
      />
      <div class="example-actions">
        <Button label="Sign in" sendingLabel="Signing in" submit seal hidden />
        <p class="example-small" role="status" data-sending-status></p>
      </div>
    </form>
  </Card>
  <Card
    label="Store orders"
    title="You are signed in"
    text="14 orders wait for a delivery. The first one leaves at 13:00."
    level={2}
    data-step="done"
    hidden
  >
    {#snippet actions()}
      <Button label="Sign out" value="sign-out" />
    {/snippet}
  </Card>
</main>
