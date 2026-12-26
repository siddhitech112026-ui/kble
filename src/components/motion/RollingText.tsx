'use client';

import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
}

/**
 * Smooth vertical dual-track label roll on hover/focus-within.
 * Falls back cleanly to static text under prefers-reduced-motion via CSS.
 */
export function RollingText({ text, className = '' }: RollingTextProps) {
  return (
    <span className={`kbl-roll ${className}`}>
      <span className="kbl-roll-track">
        <span className="kbl-roll-item">{text}</span>
        <span className="kbl-roll-item" aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}
