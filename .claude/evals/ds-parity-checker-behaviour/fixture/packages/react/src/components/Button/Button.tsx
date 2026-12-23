export function Button({ variant = 'plain', children }) {
  return <button className="ui-button" data-variant={variant}>{children}</button>;
}
