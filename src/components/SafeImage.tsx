import { useState } from 'react';
import { LotusEmblem } from './TraditionalMotifs';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Thamarai Atelier',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#5C0F1C] via-[#7A1626] to-[#3E0913] text-[#FAF5EE] p-6 text-center">
        <LotusEmblem className="w-10 h-10 text-[#EAD097] mb-3" />
        <p className="font-display text-lg tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
