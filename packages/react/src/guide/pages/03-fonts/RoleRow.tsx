import type { ReactNode } from 'react';
import { roles } from './roles.ts';

type Props = {
  role: string;
  part?: string;
  phone?: string;
  group?: boolean;
  children: ReactNode;
};

export default function RoleRow({ role: id, part, phone = id, group = false, children }: Props) {
  const roleOf = (name: string) => {
    const found = roles.find((each) => each.id === name);
    if (found === undefined) throw new Error(`There is no type role "${name}"`);
    return found;
  };
  const role = roleOf(id);
  const small = roleOf(phone);
  return (
    <div
      className="example-row"
      data-type={id}
      data-part-of={part}
      data-group={group ? '' : undefined}
    >
      <p className="example-tag">
        <strong>{role.name}</strong>
        <span data-screen="wide">{`${String(role.size)} px`}</span>
        <span data-screen="phone">{`${String(small.size)} px`}</span>
      </p>
      <div>{children}</div>
    </div>
  );
}
