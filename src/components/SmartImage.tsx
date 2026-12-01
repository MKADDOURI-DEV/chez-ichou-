import React, { useState } from 'react';
import { Mountain } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import { Language } from '../types';

interface SmartImageProps {
  mediaId: string;
  lang: Language;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showEditorialNote?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  mediaId,
  lang,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  priority = false,
  showEditorialNote = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const asset = MEDIA_ASSETS[mediaId] ?? MEDIA_ASSETS.heroValley;

  return (
    <div className={`relative overflow-hidden bg-[#E9DDCC]/60 ${className}`}>
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt[lang]}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E9DDCC] to-[#F8F5EF] text-[#252522]/70">
          <Mountain className="w-8 h-8 mb-3 text-[#B66D4B]" strokeWidth={1.5} />
          <p className="font-editorial text-lg text-[#252522]">{asset.alt[lang]}</p>
        </div>
      )}

      {showEditorialNote && !asset.isOfficialPropertyPhoto && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#252522]/75 via-[#252522]/30 to-transparent px-4 py-3 pointer-events-none">
          <p className="text-[11px] leading-snug text-[#F8F5EF]/90">
            {asset.caption[lang]}
          </p>
        </div>
      )}
    </div>
  );
};
