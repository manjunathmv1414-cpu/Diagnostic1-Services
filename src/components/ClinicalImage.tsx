import { useState } from 'react';
import { Activity } from 'lucide-react';

interface ClinicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ClinicalImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: ClinicalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F5F5] via-[#EFE9EA] to-[#E9DFDF] text-[#BC102A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-[#BC102A]/25 flex items-center justify-center mb-3 bg-white/70">
          <Activity className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#1D191A]/80 max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
