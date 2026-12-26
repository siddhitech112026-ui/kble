'use client';

import React from 'react';
import Link from 'next/link';
import { useMotionContext } from './MotionProvider';
import { RollingText } from './RollingText';

interface AnimatedLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  underline?: boolean;
  rolling?: boolean;
  label?: string;
}

export function AnimatedLink({
  href,
  children,
  className = '',
  underline = false,
  rolling = false,
  label,
  onClick,
  ...rest
}: AnimatedLinkProps) {
  const { navigate } = useMotionContext();
  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.startsWith('#');

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (isExternal) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    navigate(href);
  };

  const classes = [
    'kbl-animated-link',
    underline ? 'kbl-underline-link' : '',
    rolling ? 'group' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (isExternal) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {rolling && label ? <RollingText text={label} /> : children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={handleClick} {...rest}>
      {rolling && label ? <RollingText text={label} /> : children}
    </Link>
  );
}
