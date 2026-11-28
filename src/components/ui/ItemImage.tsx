import { useState } from 'react';

interface ItemImageProps {
  src: string;
  alt: string;
  emoji: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  responsive?: boolean;
}

/**
 * تصویر آیتم با حالت جایگزین:
 * اگر تصویر لود نشد، گرادیان + ایموجی نمایش داده می‌شود (هیچ‌وقت عکس شکسته نداریم).
 */
export function ItemImage({
  src,
  alt,
  emoji,
  className,
  loading = 'lazy',
  responsive = false,
}: ItemImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <div className={`img-fallback ${className ?? ''}`} role="img" aria-label={alt}>
        {emoji}
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={responsive ? `${src.replace(/\.webp$/, '-384.webp')} 384w, ${src} 640w` : undefined}
      sizes={responsive ? '(max-width: 600px) calc(100vw - 32px), 460px' : undefined}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}
