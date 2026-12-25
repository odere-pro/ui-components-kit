import { changeText, controlsOf, resetArgs, setArgs } from './change.ts';
import { contrastFindings, forcedColourFindings } from './colour.ts';
import { elementsOf, isDrawn, storyRoot, textsOf, type Finding } from './dom.ts';
import { partFindings } from './parts.ts';
import {
  endMotion,
  framesAreDone,
  hearNoFrame,
  resultOf,
  scriptsRan,
  sizesFollow,
} from './story.ts';
import { textFindings } from './text.ts';

const measures = {
  changeText,
  controlsOf,
  resetArgs,
  setArgs,
  endMotion,
  resultOf,
  framesAreDone,
  scriptsRan,
  sizesFollow,
  look: (): Finding[] => {
    const root = storyRoot();
    const texts = textsOf(root);
    const elements = elementsOf(root);
    if (!elements.some(isDrawn))
      return [{ fault: 'the story shows nothing', element: '', detail: '' }];
    return [
      ...textFindings(texts),
      ...contrastFindings(texts),
      ...partFindings(root, elements, texts),
    ];
  },
  fitWord: (word: string, selector: string): Finding[] => {
    const texts = textsOf(storyRoot()).filter(({ parent }) => parent.closest(selector));
    if (texts.length === 0) throw new Error(`No text in ${selector}`);
    for (const { node } of texts) node.data = word;
    return textFindings(textsOf(storyRoot()));
  },
  forcedColours: (): Finding[] => forcedColourFindings(textsOf(storyRoot())),
};

declare global {
  interface Window {
    measures: typeof measures;
  }
}

window.measures = measures;

hearNoFrame();
