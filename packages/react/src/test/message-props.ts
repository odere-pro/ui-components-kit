export type MessageFrom = 'server' | 'script';

type WithMessage = { readonly message?: unknown; readonly name: string };

export const messageProps = <P extends WithMessage>(from: MessageFrom, props?: P): P => {
  if (props === undefined) throw new Error('messageProps: the part has no fixture "invalid"');
  const { message, ...rest } = props;
  const name = `${from}-${props.name}`;
  return (from === 'server' ? { ...props, name } : { ...rest, name, 'data-text': message }) as P;
};
