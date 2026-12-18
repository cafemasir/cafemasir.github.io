import { useState } from 'react';

interface ItemImageProps {
  src: string;
  alt: string;
  emoji: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  responsive?: boolean;
  onError?: () => void;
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
  onError,
}: ItemImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const [failedThumbnailSrc, setFailedThumbnailSrc] = useState<string>();
  const thumbnail = responsive && failedThumbnailSrc !== src ? src.replace(/\.webp$/, '-384.webp') : src;
  const hasThumbnail = thumbnail !== src;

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
      srcSet={hasThumbnail ? `${thumbnail} 384w, ${src} 640w` : undefined}
      sizes={hasThumbnail ? '(max-width: 600px) calc(100vw - 32px), 460px' : undefined}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={({ currentTarget }) => {
        if (hasThumbnail && currentTarget.currentSrc === new URL(thumbnail, document.baseURI).href) {
          setFailedThumbnailSrc(src);
          return;
        }
        setFailedSrc(src);
        onError?.();
      }}
    />
  );
}
