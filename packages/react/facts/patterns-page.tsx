import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import AgentChat from '../examples/patterns/agent-chat.tsx';
import AgentTaskView from '../examples/patterns/agent-task-view.tsx';
import AppScreen from '../examples/patterns/app-screen.tsx';
import DocumentPage from '../examples/patterns/document-page.tsx';
import FilterATable from '../examples/patterns/filter-a-table.tsx';
import LiveDocs from '../examples/patterns/live-docs.tsx';

const patterns = { AgentChat, AgentTaskView, AppScreen, DocumentPage, FilterATable, LiveDocs };
export type Pattern = keyof typeof patterns;

let root: Root | undefined;

export const show = (name: Pattern): void => {
  const Page = patterns[name];
  root?.unmount();
  document.body.innerHTML = '<div></div>';
  root = createRoot(document.body.firstElementChild as HTMLElement);
  flushSync(() =>
    root?.render(
      <StrictMode>
        <Page />
      </StrictMode>,
    ),
  );
};
