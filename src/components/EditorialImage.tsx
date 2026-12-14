import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  innerClassName?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  width,
  height,
  aspectClass = 'aspect-[16/9]',
  priority = false,
  className = '',
  innerClassName = '',
  fallbackLabel = 'Architectural Study',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`editorial-image-frame relative overflow-hidden rounded-[2px] bg-[#D9CFC0] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`editorial-image-zoom h-full w-full object-cover ${innerClassName}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#A88B5A]/[0.04] mix-blend-multiply"
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#EFE9DF] via-[#D9CFC0] to-[#C8BCAE] p-6 text-[#1C1B19]"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C7F70]">
            Plate Unavailable
          </span>
          <span className="font-serif text-2xl font-light italic text-[#1C1B19]/80">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
