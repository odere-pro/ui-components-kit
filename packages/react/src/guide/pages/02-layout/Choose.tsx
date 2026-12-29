import './layout.css';
import Markdown from '../../../components/Markdown/Markdown.tsx';
import Part from '../../../components/Part/Part.tsx';
import Section from '../../../components/Section/Section.tsx';
import LiveScreen from './LiveScreen.tsx';
import { appCode, documentCode, partCode, texts } from './code.ts';

const DESKTOP = 1280;

export default function Choose() {
  return (
    <>
      <div className="layout-pair">
        <div>
          <h3 className="layout-title">Frame: people work here</h3>
          <p>
            Use it for a list of runs, a dashboard, a chat with an agent. The large title sits on
            the mesh in the prop <code>header</code>. The start page of a document site is a Frame
            too. With <code>tallMesh</code>, its mesh goes on behind the content under the title.
          </p>
          <LiveScreen
            story="guide-02-layout-screens--app-screen"
            label="A Frame with an AppNav and a PageTitle"
            width={DESKTOP}
          />
        </div>
        <div>
          <h3 className="layout-title">DocLayout: people read here</h3>
          <p>
            Use it for a guide, a report or a settings page. It is a Frame with an article in it,
            and its title is smaller and has no mesh.
          </p>
          <LiveScreen
            story="guide-02-layout-screens--document-screen"
            label="A DocLayout with an AppNav, a Toc and a Part"
            width={DESKTOP}
          />
        </div>
      </div>
      <div className="layout-code">
        <h3 className="layout-title">The code of a Frame</h3>
        <Markdown text={appCode} texts={texts} idPrefix="app-code-" />
      </div>
      <div className="layout-code">
        <h3 className="layout-title">The code of a DocLayout</h3>
        <p>
          The Toc needs the <code>id</code> of each Section, so that a click goes there.
        </p>
        <Markdown text={documentCode} texts={texts} idPrefix="document-code-" />
      </div>
      <h3 className="layout-title">Part and Section: divide a long text</h3>
      <p>
        A Section is a heading with its text. Take it for each topic. A Part is a chapter: it has a
        number, a title, a lead and Sections in it. Take it when the text has 2 or more chapters,
        because a PartNav can then show the reader the chapter that they are in. With{' '}
        <code>showNumber</code>, its title starts with the same number. A Section takes a{' '}
        <code>number</code> too, and with <code>linkLabel</code> a sign # after its title that links
        to it. Inside a DocLayout, a Part has <code>{`level={2}`}</code> and its Sections have{' '}
        <code>{`level={3}`}</code>.
      </p>
      <div className="layout-pair">
        <div className="layout-specimen">
          <Part
            id="example-part"
            number="1"
            kicker=""
            title="Start a run"
            lead="Write 1 task, then watch the agent."
            showNumber
            level={2}
          >
            <Section
              id="example-section"
              number="1.1"
              title="Write the task"
              linkLabel="Link to Write the task"
              level={3}
            >
              <p>Say what must be true at the end.</p>
            </Section>
          </Part>
        </div>
        <div>
          <Markdown text={partCode} texts={texts} idPrefix="part-code-" />
        </div>
      </div>
    </>
  );
}
