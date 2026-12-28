'use client';

import '@odere-pro/ui-components-kit-css/theme.css';
import '../shared/example.css';
import './sign-in.css';
import Button from '../../components/Button/Button.tsx';
import Card from '../../components/Card/Card.tsx';
import ErrorNote from '../../components/ErrorNote/ErrorNote.tsx';
import Field from '../../components/Field/Field.tsx';
import VisuallyHidden from '../../components/VisuallyHidden/VisuallyHidden.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { answerAfter } from '../shared/fake-server.ts';
import { signIn } from './sign-in.ts';

const bind = signIn(answerAfter(1));

export default function SignIn() {
  const { root, ref } = useRoot();
  useShown(root, bind);
  return (
    <main className="sign-in" data-example="sign-in" ref={ref}>
      <h1 className="sign-in-app">
        <VisuallyHidden text="Store orders" />
      </h1>
      <Card label="Store orders" title="Sign in" level={2} data-step="form">
        <form className="sign-in-form" method="post" noValidate>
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
          <div className="example-actions">
            <Button label="Sign in" sendingLabel="Signing in" submit seal hidden />
            <p className="example-small" role="status" data-sending-status="" />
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
        actions={<Button label="Sign out" value="sign-out" />}
      />
    </main>
  );
}
