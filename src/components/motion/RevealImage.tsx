import type { ComponentProps } from 'react';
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
  className = '',
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`photo ${aspectClass} ${className}`}>
      <Photo src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} />
    </div>
  );
}
