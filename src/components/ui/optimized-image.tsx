"use client";

import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { imagekitConfig, buildImagekitUrl } from '@/lib/imagekit';
import { BLUR_MAP } from '@/lib/blur-map';
import { cn } from '@/lib/utils';

// Neutral grey 16x12 WebP, used when a src has no entry in BLUR_MAP.
const NEUTRAL =
  'data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoQAAwAA4BaJaQAA3AA/vEAgAA=';

interface OptimizedImageProps extends ComponentProps<'img'> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  transformation?: Array<Record<string, any>>;
  className?: string;
  priority?: boolean;
  /** Kept for backward compatibility: blur-up is now the default for every image. */
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  /** Logos / icons: no blur-up, no LQIP background. */
  plain?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  transformation,
  className,
  priority,
  placeholder,
  blurDataURL,
  plain,
  loading,
  ...props
}: OptimizedImageProps) {
  // `site:/path` is served from this site's own public/; absolute URLs pass
  // through; everything else is an ImageKit path. ImageKit is requested with
  // NO query: the plain URL negotiates a small auto-format (WebP), and this
  // account rejects every transform (HTTP 400).
  const local = src.startsWith('site:') ? src.slice(5) : /^https?:\/\//.test(src) ? src : null;

  const imageUrl = local
    ?? (transformation
      ? buildImagekitUrl({ src, transformation })
      : `${imagekitConfig.urlEndpoint}${src}`);

  const lqip = blurDataURL ?? BLUR_MAP[src] ?? NEUTRAL;

  const loadingProps = priority
    ? { loading: 'eager' as const }
    : { loading: loading || ('lazy' as const) };

  // Filter out custom props that shouldn't be passed to img element
  const { quality, onLoad, onError, style, ...imgProps } = props as typeof props & { quality?: unknown };

  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // An image can finish loading before hydration, so onLoad never fires.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true);
  }, [imageUrl]);

  const fillStyle = fill
    ? {
        position: 'absolute' as const,
        width: '100%',
        height: '100%',
        inset: 0,
        objectFit: 'cover' as const,
      }
    : undefined;

  const blurStyle = plain || loaded
    ? undefined
    : {
        backgroundImage: `url(${lqip})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // keep the blur halo inside the image box
        clipPath: 'inset(0)',
      };

  return (
    <img
      ref={ref}
      src={imageUrl}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      decoding="async"
      className={cn(
        className,
        !plain && [
          'transition-[filter,scale] duration-700 ease-out',
          'motion-reduce:transition-none motion-reduce:blur-none motion-reduce:scale-100',
          loaded ? 'blur-none scale-100' : 'blur-xl scale-105',
        ],
      )}
      style={{ ...fillStyle, ...blurStyle, ...style }}
      {...loadingProps}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      {...imgProps}
    />
  );
}
