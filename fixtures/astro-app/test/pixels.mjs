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
