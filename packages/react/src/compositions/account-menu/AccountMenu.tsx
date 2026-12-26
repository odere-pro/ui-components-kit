'use client';

import './account-menu.css';
import { person16 } from '@odere-pro/ui-components-kit-icons';
import Button from '../../components/Button/Button.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Menu from '../../components/Menu/Menu.tsx';
import Section from '../../components/Section/Section.tsx';
import Icon from '../../Icon.tsx';
import Example from '../shared/Example.tsx';
import { bindAccountMenu } from './account-menu.ts';
import { entries, pages } from './data.ts';

export default function AccountMenu() {
  return (
    <Example
      name="account-menu"
      bind={bindAccountMenu}
      bar={
        <header className="account-menu-bar">
          <Kicker text="Store orders" className="account-menu-name" />
          <Menu label="Account" items={entries} icon={<Icon svg={person16} />} />
        </header>
      }
    >
      {pages.map(({ id, title, text }, index) => (
        <Section key={id} id={`page-${id}`} title={title} data-page={id} hidden={index > 0}>
          <div className="example-stack">
            <p className="example-text">{text}</p>
            {index > 0 && (
              <Button
                label={id === 'sign-out' ? 'Sign in again' : 'Back to the orders'}
                value="orders"
              />
            )}
          </div>
        </Section>
      ))}
    </Example>
  );
}
