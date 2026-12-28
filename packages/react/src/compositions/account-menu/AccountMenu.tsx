'use client';

import '../shared/example.css';
import { person16 } from '@odere-pro/ui-components-kit-icons';
import AppNav from '../../components/AppNav/AppNav.tsx';
import Button from '../../components/Button/Button.tsx';
import Frame from '../../components/Frame/Frame.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Menu from '../../components/Menu/Menu.tsx';
import Section from '../../components/Section/Section.tsx';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { bindAccountMenu } from './account-menu.ts';
import { entries, links, pages } from './data.ts';

export default function AccountMenu() {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bindAccountMenu);
  const account = <Menu label="Account" items={entries} icon={<Icon svg={person16} />} />;
  return (
    <div data-example="account-menu" ref={ref}>
      <Frame
        leftLabel="Pages"
        skipLabel="Skip to the content"
        top={
          <>
            <AppNav
              label="Pages"
              appName="Store orders"
              menuLabel="List of pages"
              items={links}
              end={account}
            />
            <Kicker text="Store orders" data-app-name hidden />
          </>
        }
      >
        {pages.map(({ id, title, text, back }, index) => (
          <Section key={id} id={`page-${id}`} title={title} data-page={id} hidden={index > 0}>
            <div className="example-stack">
              <p className="example-text">{text}</p>
              {back !== undefined && <Button label={back} value="orders" />}
            </div>
          </Section>
        ))}
      </Frame>
    </div>
  );
}
