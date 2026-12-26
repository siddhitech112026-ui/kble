import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export type AnimatedLinkVariant = 'underline' | 'text' | 'arrow' | 'accent' | 'pill' | 'plain';

export function AnimatedLink({
  href,
  underline,
  variant,
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  underline?: boolean;
  variant?: AnimatedLinkVariant;
}) {
  const isInternalRoute =
    href.startsWith('/') && !href.startsWith('//') && !rest.download && !href.startsWith('#');
  const Tag = isInternalRoute ? Link : 'a';
  const resolved = variant ?? (underline ? 'underline' : 'plain');
  const variantClass =
    resolved === 'underline'
      ? 'kbl-underline-link'
      : resolved === 'text'
        ? 'kbl-text-link'
        : resolved === 'arrow'
          ? 'kbl-arrow-link'
          : resolved === 'accent'
            ? 'kbl-accent-link'
            : '';

  return (
    <Tag
      href={href}
      className={`kbl-animated-link ${variantClass} ${className}`.trim()}
      {...rest}
    />
  );
}
