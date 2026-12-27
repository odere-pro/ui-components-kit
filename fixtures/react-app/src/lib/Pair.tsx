import Sample from './Sample.tsx';
import { pairOf } from './samples.ts';

const tall = (share: number) => ({ minBlockSize: `${share}vh` });

export default function Pair({ name, index = 0 }: { name: string; index?: number }) {
  const tables = name === 'FilterBar' ? pairOf('DataTable') : [];
  const opens = name === 'Dialog' ? ['dialog-1', 'dialog-2'] : [];
  const sections = name === 'Toc' ? ['first', 'second'] : [];
  const parts = ['PartNav', 'ProgressBar', 'Toc'].includes(name) ? ['start', 'use'] : [];
  return (
    <>
      {opens.map((id) => (
        <Sample
          key={id}
          name="Button"
          values={{ label: 'Open', hidden: true, 'data-ui-dialog-open': id }}
        />
      ))}
      {pairOf(name, index).map((values, copy) => (
        <div key={copy} data-copy={copy + 1}>
          <Sample name={name} values={values} />
        </div>
      ))}
      {tables.map((values) => (
        <Sample key={String(values.id)} name="DataTable" values={values} />
      ))}
      {parts.length > 0 && (
        <main>
          {parts.map((id, part) => (
            <section key={id} className="ui-part" data-part={part + 1} id={id} style={tall(150)}>
              {sections.map((section) => (
                <section
                  key={section}
                  data-section
                  id={`${section}-${part + 1}`}
                  style={tall(150)}
                />
              ))}
            </section>
          ))}
        </main>
      )}
      {name === 'ProgressBar' && <div style={tall(300)} />}
    </>
  );
}
