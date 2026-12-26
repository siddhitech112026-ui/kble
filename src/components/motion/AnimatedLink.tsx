import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export function AnimatedLink({
  href,
  underline,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; underline?: boolean }) {
  const Tag = href.startsWith('/') && !href.startsWith('//') && !rest.download ? Link : 'a';
  return (
    <Tag
      href={href}
      className={`kbl-animated-link ${underline ? 'kbl-underline-link' : ''} ${className}`}
      {...rest}
    />
  );
}
