import type { Page } from 'playwright';

export type Difference = {
  pixels: number;
  total: number;
  guide: [number, number];
  story: [number, number];
  strongest: number;
  images?: string;
};

const difference = async ([guide, story]: [string, string]): Promise<Difference> => {
  const GAP = 16;
  const canvasOf = (width: number, height: number) => {
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d');
    if (context === null) throw new Error('guide: no canvas');
    return { canvas, context };
  };
  const read = async (data: string) => {
    const bytes = Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0));
    const image = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const { context } = canvasOf(image.width, image.height);
    context.drawImage(image, 0, 0);
    const { data: levels, width, height } = context.getImageData(0, 0, image.width, image.height);
    return { image, levels, words: new Uint32Array(levels.buffer), width, height };
  };
  const [a, b] = [await read(guide), await read(story)];
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const marks = new ImageData(width, height);
  let [pixels, total] = [0, 0];
  let strongest = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const [inA, inB] = [x < a.width && y < a.height, x < b.width && y < b.height];
      if (!inA && !inB) continue;
      total += 1;
      const both = inA && inB;
      const [i, j] = [y * a.width + x, y * b.width + x];
      const same = both && a.words[i] === b.words[j];
      const at = (y * width + x) * 4;
      const grey = both ? 192 + ((a.levels[i * 4 + 1] ?? 0) >> 2) : 255;
      marks.data[at] = same ? grey : 214;
      marks.data[at + 1] = same ? grey : 0;
      marks.data[at + 2] = same ? grey : 60;
      marks.data[at + 3] = 255;
      if (same) continue;
      pixels += 1;
      for (let channel = 0; channel < 4; channel += 1) {
        const [p, q] = [a.levels[i * 4 + channel] ?? 0, b.levels[j * 4 + channel] ?? 0];
        strongest = Math.max(strongest, both ? Math.abs(p - q) : 255);
      }
    }
  }
  const result: Difference = {
    pixels,
    total,
    strongest,
    guide: [a.width, a.height],
    story: [b.width, b.height],
  };
  if (pixels === 0) return result;
  const { canvas, context } = canvasOf(width * 3 + GAP * 2, height);
  context.fillStyle = 'gray';
  context.fillRect(0, 0, canvas.width, height);
  context.drawImage(a.image, 0, 0);
  context.drawImage(b.image, width + GAP, 0);
  context.putImageData(marks, (width + GAP) * 2, 0);
  const blob = await canvas.convertToBlob({ type: 'image/png' });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let text = '';
  for (let at = 0; at < bytes.length; at += 32768)
    text += String.fromCharCode(...bytes.subarray(at, at + 32768));
  return { ...result, images: btoa(text) };
};

export const compareImages = (page: Page, guide: Buffer, story: Buffer): Promise<Difference> =>
  page.evaluate(difference, [guide.toString('base64'), story.toString('base64')] as [
    string,
    string,
  ]);
