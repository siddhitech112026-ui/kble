import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export type AnimatedLinkVariant = 'underline' | 'arrow' | 'accent' | 'pill' | 'plain';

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
  const resolvedVariant = variant ?? (underline ? 'underline' : 'plain');
  const variantClass =
    resolvedVariant === 'underline'
      ? 'kbl-underline-link'
      : resolvedVariant === 'arrow'
        ? 'kbl-arrow-link'
        : resolvedVariant === 'accent'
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
