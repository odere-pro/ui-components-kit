const channel = (value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);

const luminance = (colour) => {
  const [red, green, blue] = colour.map((value) => channel(value / 255));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

export const contrast = (one, other) => {
  const [light, dark] = [luminance(one), luminance(other)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
};

export const rgbOf = (text) =>
  text
    .match(/[\d.]+/g)
    .slice(0, 3)
    .map(Number);

const read = async (source) => {
  const picture = new Image();
  picture.src = `data:image/png;base64,${source}`;
  await picture.decode();
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [picture.width, picture.height];
  const context = canvas.getContext('2d');
  context.drawImage(picture, 0, 0);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const linear = Array.from({ length: 256 }, (_, value) =>
    value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4,
  );
  let [darkest, lightest, least, most, steps] = [0, 0, 2, -1, 0];
  for (let at = 0; at < data.length; at += 4) {
    const light =
      0.2126 * linear[data[at]] + 0.7152 * linear[data[at + 1]] + 0.0722 * linear[data[at + 2]];
    if (light < least) [least, darkest] = [light, at];
    if (light > most) [most, lightest] = [light, at];
    if (at > 0) steps += Math.abs(data[at + 1] - data[at - 3]);
  }
  const colour = (at) => [...data.slice(at, at + 3)];
  return {
    darkest: colour(darkest),
    lightest: colour(lightest),
    step: steps / (data.length / 4 - 1),
  };
};

export async function groundOf(page, clip) {
  const image = await page.screenshot({ clip, animations: 'disabled' });
  return page.evaluate(read, image.toString('base64'));
}

const compare = async ([before, after, ground, colour]) => {
  const pixels = async (source) => {
    const picture = new Image();
    picture.src = `data:image/png;base64,${source}`;
    await picture.decode();
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [picture.width, picture.height];
    const context = canvas.getContext('2d');
    context.drawImage(picture, 0, 0);
    return context.getImageData(0, 0, canvas.width, canvas.height);
  };
  const [old, now, below] = await Promise.all([before, after, ground].map(pixels));
  const under = [];
  let count = 0;
  let [left, top, right, bottom] = [Infinity, Infinity, 0, 0];
  const [oldPixels, nowPixels, belowPixels] = [old, now, below].map(
    ({ data }) => new Uint32Array(data.buffer),
  );
  for (let at = 0; at < now.data.length; at += 4) {
    if ([oldPixels[at / 4], belowPixels[at / 4]].includes(nowPixels[at / 4])) continue;
    const far = (data) => Math.hypot(...colour.map((value, i) => data[at + i] - value));
    if (far(old.data) < 24 || far(now.data) > far(old.data) * 0.4) continue;
    const [x, y] = [(at / 4) % now.width, Math.floor(at / 4 / now.width)];
    [left, top] = [Math.min(left, x), Math.min(top, y)];
    [right, bottom] = [Math.max(right, x + 1), Math.max(bottom, y + 1)];
    count += 1;
    if (far(below.data) >= 24) under.push([...below.data.slice(at, at + 3)]);
  }
  return { under, count, around: 2 * (right - left + bottom - top) };
};

export async function newPixels(page, before, after, ground, colour) {
  const { under, count, around } = await page.evaluate(compare, [before, after, ground, colour]);
  if (under.length === 0) return { thickness: 0, contrast: 0 };
  const steps = under.map((ground) => contrast(ground, colour)).sort((a, b) => a - b);
  return {
    thickness: count / around,
    contrast: steps[Math.floor(steps.length * 0.05)],
  };
}
