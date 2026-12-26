type Log = { error: (...parts: unknown[]) => void };

export const holdWarnings = (log: Log): { stop: () => void; check: () => void } => {
  const own = log.error;
  const heard: string[] = [];
  log.error = (...parts) => {
    if (!(parts[0] instanceof Error)) heard.push(parts.map(String).join(' '));
    own.apply(log, parts);
  };
  return {
    stop: () => {
      log.error = own;
    },
    check: () => {
      if (heard.length > 0) throw new Error(`The story wrote an error: ${heard.join('\n')}`);
    },
  };
};
