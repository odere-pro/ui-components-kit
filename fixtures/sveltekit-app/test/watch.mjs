export function watchPage() {
  const heard = [];
  window.lastEvents = () => heard.slice(-20);
  for (const type of ['focusin', 'focusout', 'input', 'toggle'])
    document.addEventListener(
      type,
      ({ target }) => heard.push(`${Math.round(performance.now())} ms ${type} ${target.nodeName}`),
      true,
    );
  const live = new Map();
  const add = (label, key) => live.set(key, label);
  const places = () => [
    [window, 'window'],
    [document, 'document'],
    [document.documentElement, 'html'],
    [document.body, 'body'],
  ];
  const labelOf = (target) =>
    target instanceof MediaQueryList ? 'media' : places().find(([place]) => place === target)?.[1];
  const captures = (options) => Boolean(typeof options === 'object' ? options?.capture : options);
  const keys = new WeakMap();
  const keyOf = (target, type, listener, options) => {
    if (!keys.has(target)) keys.set(target, new Map());
    const own = keys.get(target);
    const name = `${type} ${captures(options)}`;
    if (!own.has(name)) own.set(name, new Map());
    const listeners = own.get(name);
    if (!listeners.has(listener)) listeners.set(listener, {});
    return listeners.get(listener);
  };
  const { addEventListener, removeEventListener } = EventTarget.prototype;
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    const target = this ?? window;
    const label = labelOf(target);
    if (label && listener && !options?.signal?.aborted) {
      const key = keyOf(target, type, listener, options);
      add(`${label}: ${type}`, key);
      const drop = () => live.delete(key);
      if (options?.once) addEventListener.call(target, type, drop, options);
      if (options?.signal) addEventListener.call(options.signal, 'abort', drop, { once: true });
    }
    return addEventListener.call(target, type, listener, options);
  };
  EventTarget.prototype.removeEventListener = function (type, listener, options) {
    const target = this ?? window;
    if (labelOf(target) && listener) live.delete(keyOf(target, type, listener, options));
    return removeEventListener.call(target, type, listener, options);
  };
  for (const name of ['MutationObserver', 'ResizeObserver', 'IntersectionObserver']) {
    const { observe, disconnect } = window[name].prototype;
    window[name].prototype.observe = function (...args) {
      add(name, this);
      return observe.apply(this, args);
    };
    window[name].prototype.disconnect = function () {
      live.delete(this);
      return disconnect.call(this);
    };
  }
  const { setInterval, clearInterval } = window;
  window.setInterval = (...args) => {
    const id = setInterval(...args);
    add('interval', id);
    return id;
  };
  window.clearInterval = (id) => {
    live.delete(id);
    clearInterval(id);
  };
  window.stillLive = () => [...live.values()].sort();
}
