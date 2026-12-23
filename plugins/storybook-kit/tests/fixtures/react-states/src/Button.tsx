import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Size = 'small' | 'medium' | 'large';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: 'neutral' | 'danger';
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
}

export function Button({ label, tone = 'neutral', size = 'medium', loading, icon, ...rest }: ButtonProps) {
  return (
    <button type="button" aria-busy={loading} className={`${tone} ${size}`} {...rest}>
      {icon}
      {loading ? 'Saving' : label}
    </button>
  );
}
