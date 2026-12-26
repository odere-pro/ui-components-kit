import Frame from '@odere-pro/ui-components-kit-react/Frame';
import Section from '@odere-pro/ui-components-kit-react/Section';
import type { PageProps } from '../site.tsx';

export const names = ['one', 'two'];

export default function FramePage({ name }: PageProps) {
  const left = (
    <>
      <a data-next href={`/frame/${name === 'one' ? 'two' : 'one'}/`}>
        Next page
      </a>
      <a data-part-link href="#last">
        Last section
      </a>
    </>
  );
  return (
    <Frame leftLabel="Pages" skipLabel="Skip to the text" left={left}>
      <h1>Page {name}</h1>
      <div style={{ blockSize: '300vh' }} />
      <Section id="last" title="Last section" level={2}>
        <div style={{ blockSize: '150vh' }} />
      </Section>
    </Frame>
  );
}
