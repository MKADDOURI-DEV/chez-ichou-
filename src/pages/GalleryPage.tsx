import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { GALLERY_ITEMS } from '../data/hotelData';
import { MEDIA_ASSETS } from '../data/media';
import { TRANSLATIONS } from '../data/translations';
import { GalleryCategory, Language } from '../types';

interface GalleryPageProps {
  lang: Language;
}

const CATEGORIES: GalleryCategory[] = [
  'all',
  'rooms',
  'exterior',
  'restaurant',
  'pool',
  'terrace',
  'valley',
  'experiences',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].gallery;
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;
  const activeAsset = activeItem ? MEDIA_ASSETS[activeItem.mediaId] : null;

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF] min-h-screen">
      <section className="py-14 md:py-20 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522]">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#252522]/80 max-w-2xl">{t.subtitle}</p>
          <div className="p-4 bg-[#E9DDCC]/45 border border-[#E9DDCC] rounded-sm text-xs text-[#252522]/80 max-w-3xl">
            {t.replaceableNotice}
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="pt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#252522] text-[#F8F5EF] border-[#252522]'
                      : 'bg-white text-[#252522]/80 border-[#E9DDCC] hover:border-[#B66D4B] hover:text-[#252522]'
                  }`}
                >
                  {t.categories[category]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Image Grid */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const asset = MEDIA_ASSETS[item.mediaId];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-start bg-white border border-[#E9DDCC] rounded-sm overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SmartImage
                    mediaId={item.mediaId}
                    lang={lang}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-medium text-[#B66D4B]">
                    {t.categories[item.category]}
                  </p>
                  <p className="text-xs text-[#252522]/75 line-clamp-2">
                    {asset?.caption[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeAsset && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#252522]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.closeLightbox}
            className="absolute top-4 end-4 w-11 h-11 inline-flex items-center justify-center text-[#F8F5EF] hover:bg-white/10 rounded-sm transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev === null
                  ? null
                  : (prev - 1 + filteredItems.length) % filteredItems.length
              )
            }
            aria-label={t.previous}
            className="hidden sm:inline-flex w-11 h-11 items-center justify-center text-[#F8F5EF] hover:bg-white/10 rounded-sm transition-colors me-4 shrink-0"
          >
            <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
          </button>

          <div className="max-w-4xl w-full space-y-3">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#252522]">
              <img
                src={activeAsset.src}
                alt={activeAsset.alt[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E9DDCC]">
              <span>
                {t.categories[activeItem.category]} · {activeAsset.alt[lang]}
              </span>
              <span className="tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev === null ? null : (prev + 1) % filteredItems.length
              )
            }
            aria-label={t.next}
            className="hidden sm:inline-flex w-11 h-11 items-center justify-center text-[#F8F5EF] hover:bg-white/10 rounded-sm transition-colors ms-4 shrink-0"
          >
            <ChevronRight className="w-6 h-6 rtl:rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
};
