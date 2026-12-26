import type { ReactNode } from 'react';

export const hasContent = (content: ReactNode): boolean =>
  content !== undefined && content !== null && typeof content !== 'boolean' && content !== '';
