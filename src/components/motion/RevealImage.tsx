'use client';

import React, { useRef, type ComponentProps } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion/tokens';
import { useIsCompactViewport, useReducedMotion } from '@/lib/motion/useReducedMotion';
import { ensureGsapRegistered, useIsParentOrchestrated } from '@/lib/motion/orchestration';

export type RevealImageVariant = 'portal' | 'curtain' | 'arch' | 'card' | 'subtle';

export function Photo({
  src,
  alt,
  sizes = '(max-width:800px) 100vw, 50vw',
  loading = 'lazy',
  ...props
}: ComponentProps<'img'> & { src: string; alt: string }) {
  const base = src.replace(/\.(jpg|png)$/, '');
  const max = base.endsWith('architecture') ? 1672 : 1344;
  return (
    <img
      {...props}
      alt={alt}
      loading={loading}
      sizes={sizes}
      width={max}
      height={Math.round((max * 9) / 16)}
      src={base + '.webp'}
      srcSet={`${base}-520.webp 520w, ${base}-960.webp 960w, ${base}.webp ${max}w`}
    />
  );
}

export function RevealImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  priority,
  variant = 'curtain',
  goldFrame = false,
  orchestrated,
  triggerOnScroll = true,
  delay = 0,
  className = '',
  sizes,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  variant?: RevealImageVariant;
  goldFrame?: boolean;
  orchestrated?: boolean;
  triggerOnScroll?: boolean;
  delay?: number;
  className?: string;
  sizes?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const compact = useIsCompactViewport();
  const parentOwned = useIsParentOrchestrated(orchestrated);

  useGSAP(
    () => {
      const outer = outerRef.current;
      const media = mediaRef.current;
      if (!outer || !media || reduced || parentOwned) return;

      ensureGsapRegistered();

      const scrollTrigger = triggerOnScroll
        ? {
            trigger: outer,
            start: 'top 86%',
            once: true,
          }
        : undefined;

      if (compact || variant === 'subtle') {
        const anim = gsap.from(media, {
          opacity: 0.25,
          scale: 1.03,
          duration: MOTION_DURATION.sectionReveal,
          delay,
          ease: MOTION_EASE.standard,
          clearProps: 'transform,opacity',
          scrollTrigger,
        });
        return () => anim.kill();
      }

      const clipFrom: Record<Exclude<RevealImageVariant, 'subtle'>, string> = {
        portal: 'inset(8% 4% 8% 4% round 36px)',
        curtain: 'inset(0% 0% 100% 0% round 24px)',
        arch: 'inset(14% 8% 0% 8% round 42px)',
        card: 'inset(100% 0% 0% 0% round 16px)',
      };

      const anim = gsap.fromTo(
        media,
        {
          clipPath: clipFrom[variant],
          scale: variant === 'card' ? 1.04 : 1.065,
          opacity: 0.35,
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          scale: 1,
          opacity: 1,
          duration: MOTION_DURATION.imageReveal,
          delay,
          ease: MOTION_EASE.entrance,
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger,
        },
      );

      return () => anim.kill();
    },
    {
      scope: outerRef,
      revertOnUpdate: true,
      dependencies: [variant, triggerOnScroll, delay, reduced, compact, parentOwned],
    },
  );

  return (
    <div
      ref={outerRef}
      data-choreo={parentOwned ? 'image' : undefined}
      data-gold-frame={goldFrame ? 'true' : undefined}
      className={`photo ${aspectClass} ${className}`}
    >
      <div ref={mediaRef} className="kbl-reveal-media">
        <Photo
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
    </div>
  );
}
