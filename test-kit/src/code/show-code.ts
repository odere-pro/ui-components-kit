import { addons } from 'storybook/preview-api';
import { codeOfStory, type CodeSource, type Story } from './code-of-story.ts';
import { CODE_ASKED, CODE_SHOWN } from './events.ts';
import type { ShownCode } from './types.ts';

export const showCode = (source: CodeSource) => {
  let last: ShownCode | { storyId: string } | undefined;
  let isHeard = false;
  return (draw: () => unknown, story: Story): unknown => {
    const channel = addons.getChannel();
    if (!isHeard) {
      isHeard = true;
      channel.on(CODE_ASKED, () => last && channel.emit(CODE_SHOWN, last));
    }
    const asked = { storyId: story.id };
    last = asked;
    void codeOfStory(source, story).then((code) => {
      if (last !== asked) return;
      last = code ?? asked;
      channel.emit(CODE_SHOWN, last);
    });
    return draw();
  };
};
