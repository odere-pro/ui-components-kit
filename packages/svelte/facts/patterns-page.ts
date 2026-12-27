import { flushSync, mount, unmount } from 'svelte';
import AgentChat from '../examples/patterns/agent-chat.svelte';
import AgentTaskView from '../examples/patterns/agent-task-view.svelte';

const patterns = { AgentChat, AgentTaskView };
export type Pattern = keyof typeof patterns;

let shown: ReturnType<typeof mount> | undefined;

export const show = async (name: Pattern): Promise<void> => {
  if (shown !== undefined) await unmount(shown);
  document.body.replaceChildren();
  shown = mount(patterns[name], { target: document.body });
  flushSync();
};
