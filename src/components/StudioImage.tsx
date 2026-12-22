import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#EAE5DB] p-6 text-center text-[#5F5A51]"
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 text-[#8A6B2F]" strokeWidth={1.25} />
        <span className="font-display text-lg font-medium text-[#141413]">
          {fallbackTitle ?? "Sahota Creations Architect's"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
