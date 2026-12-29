import Link from '../../../components/Link/Link.tsx';
import Table from '../../../components/Table/Table.tsx';
import { chooseGroups, chooseHead } from '@odere-pro/ui-components-kit-test-kit/choose-by-need.ts';
import KitPage from '../../kit/KitPage.tsx';
import KitSection from '../../kit/KitSection.tsx';

export default function ChooseByNeedPage() {
  return (
    <KitPage
      title="Choose by need"
      goal="This page helps you to find the component for a need. Start from what the user wants to do, not from a name. Each name opens the stories of the component."
      words={['agent', 'component', 'part', 'section']}
      sections={chooseGroups.map(({ id, title }) => ({ id, title }))}
    >
      {chooseGroups.map(({ id, title, rows }) => (
        <KitSection key={id} id={id} title={title}>
          <Table
            head={chooseHead}
            rows={rows.map(({ need, use, apart }) => [need, use, apart])}
            caption={title}
            captionHidden
            rowsContent={
              <>
                <thead>
                  <tr>
                    {chooseHead.map((name) => (
                      <th key={name} scope="col">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ need, use, apart, href }) => (
                    <tr key={need}>
                      <th scope="row">{need}</th>
                      <td>
                        <Link href={href} label={use} />
                      </td>
                      <td>{apart}</td>
                    </tr>
                  ))}
                </tbody>
              </>
            }
          />
        </KitSection>
      ))}
    </KitPage>
  );
}
