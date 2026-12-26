'use client';

import React from 'react';
import Link from 'next/link';

export type MotionButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon';

interface BaseProps {
  variant?: MotionButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type LinkButtonProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

/**
 * Unified button system with a single stable text node,
 * directional edge-sweep fill (via CSS ::before), focus-visible ring,
 * and immediate press feedback.
 */
export function MotionButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: LinkButtonProps | NativeButtonProps) {
  const classes = `kbl-btn kbl-btn-${variant} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    const isInternal =
      href.startsWith('/') && !href.startsWith('//') && !anchorProps.download && !href.startsWith('#');
    if (isInternal) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
