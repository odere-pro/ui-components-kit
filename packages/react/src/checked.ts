export const checked = <P extends object>(
  name: string,
  props: P,
  problemsOf: (props: P) => readonly string[],
): P => {
  const problems = problemsOf(props);
  if (problems.length > 0) throw new Error(`${name}: ${problems.join('; ')}`);
  return props;
};
