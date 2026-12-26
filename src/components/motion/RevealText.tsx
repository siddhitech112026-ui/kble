import type { ReactNode } from 'react';
export function RevealText({
  as: Tag = 'div',
  children,
  className,
  triggerOnScroll = true,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'div';
  children: ReactNode;
  className?: string;
  triggerOnScroll?: boolean;
}) {
  return <Tag className={className + (triggerOnScroll ? ' reveal' : '')}>{children}</Tag>;
}
