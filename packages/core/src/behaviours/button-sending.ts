const fault = (text: string): Error => new Error(`setSending: ${text}`);

export const holdPress = (event: Pick<Event, 'preventDefault' | 'stopPropagation'>): void => {
  event.preventDefault();
  event.stopPropagation();
};

export const setSending = (button: HTMLElement, isSending: boolean): void => {
  if (!button.matches('.ui-button')) throw fault('the element is not a Button');
  if (!button.querySelector('[data-part="sending"]')) throw fault('the Button has no sendingLabel');
  button.toggleAttribute('data-sending', isSending);
  if (isSending) {
    button.setAttribute('aria-disabled', 'true');
    button.addEventListener('click', holdPress, true);
  } else {
    button.removeAttribute('aria-disabled');
    button.removeEventListener('click', holdPress, true);
  }
};
