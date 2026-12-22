import { describe, expect, it } from 'vitest';
import { placeList } from './shared/place.ts';

const view = { width: 390, height: 800 };
const at = (left: number, top: number) => ({ left, top, bottom: top + 34 });

describe('L-3 placeList', () => {
  it('opens under the button, at its start side', () => {
    expect(placeList(at(21, 100), { width: 200, height: 112 }, view, 8)).toEqual({
      left: 21,
      top: 142,
      side: 'below',
      room: 650,
    });
  });

  it('opens above when the list does not fit below', () => {
    expect(placeList(at(21, 700), { width: 200, height: 112 }, view, 8)).toMatchObject({
      top: 580,
      side: 'above',
      room: 684,
    });
  });

  it('stays 8 px inside the viewport at each side', () => {
    expect(placeList(at(300, 100), { width: 200, height: 112 }, view, 8).left).toBe(182);
    expect(placeList(at(0, 100), { width: 200, height: 112 }, view, 8).left).toBe(8);
    expect(placeList(at(300, 100), { width: 400, height: 112 }, view, 8).left).toBe(8);
  });

  it('takes the side with more room when the list fits on none', () => {
    const list = { width: 200, height: 900 };
    expect(placeList(at(21, 300), list, view, 8)).toMatchObject({ side: 'below', room: 450 });
    expect(placeList(at(21, 500), list, view, 8)).toMatchObject({ side: 'above', top: 8 });
  });

  it('gives no negative room when the button is outside the viewport', () => {
    expect(
      placeList(at(21, 900), { width: 200, height: 900 }, { width: 390, height: 0 }, 8).room,
    ).toBe(884);
    expect(
      placeList(at(21, -40), { width: 200, height: 9 }, { width: 390, height: 0 }, 8).room,
    ).toBe(0);
  });
});
