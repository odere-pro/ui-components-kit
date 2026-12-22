import { describe, expect, it } from 'vitest';
import { rootAttributes } from './attributes.ts';

describe('H-3 rootAttributes gives the root the attributes of the component and of the page', () => {
  it('keeps each attribute of the page that the component does not set', () => {
    expect(rootAttributes({ class: 'ui-badge' }, { id: 'save', 'data-test': 'x' })).toEqual({
      class: 'ui-badge',
      id: 'save',
      'data-test': 'x',
    });
  });

  it.each(['class', 'className'])('joins %s, with the class of the component first', (name) => {
    expect(rootAttributes({ [name]: 'ui-badge' }, { [name]: 'mine' })[name]).toBe('ui-badge mine');
    expect(rootAttributes({ [name]: 'ui-badge' }, { [name]: undefined })[name]).toBe('ui-badge');
  });

  it('lets an attribute that the component sets win, also when its value is false', () => {
    const own = { type: 'button', 'data-ui-copy': '', hidden: false };
    expect(rootAttributes(own, { type: 'submit', 'data-ui-copy': 'x', hidden: true })).toEqual(own);
  });

  it('takes the value of the page when the component gives no value', () => {
    expect(rootAttributes({ rel: undefined }, { rel: 'nofollow' })).toEqual({ rel: 'nofollow' });
    expect(rootAttributes({ rel: undefined }, {})).toEqual({});
  });
});
