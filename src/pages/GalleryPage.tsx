import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { EASE, Reveal } from '../components/motion/primitives';
import { SmartImage } from '../components/SmartImage';
import { GALLERY_ITEMS } from '../data/hotelData';
import { MEDIA_ASSETS } from '../data/media';
import { TRANSLATIONS } from '../data/translations';
import { GalleryCategory, Language } from '../types';

interface GalleryPageProps {
  lang: Language;
}

const CATEGORIES: GalleryCategory[] = ['all', 'rooms', 'exterior', 'restaurant', 'pool', 'terrace', 'valley', 'experiences'];
const RATIOS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]'];

export const GalleryPage: React.FC<GalleryPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].gallery;
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const filteredItems =
    activeCategory === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const step = useCallback(
    (d: number) => {
      setDirection(d);
      setLightboxIndex((prev) => (prev === null ? null : (prev + d + filteredItems.length) % filteredItems.length));
    },
    [filteredItems.length]
  );
  const close = useCallback(() => {
    setLightboxIndex(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(lang === 'ar' ? -1 : 1);
      if (e.key === 'ArrowLeft') step(lang === 'ar' ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex === null, step, close, lang]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;
  const activeAsset = activeItem ? MEDIA_ASSETS[activeItem.mediaId] : null;

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      <PageHero lang={lang} mediaId="terracePool" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

      <section className="py-10 border-b border-[#E9DDCC] bg-[#F8F5EF] sticky top-16 md:top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <div role="tablist" aria-label={t.title} className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none]">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase rounded-full whitespace-nowrap shrink-0 transition-colors duration-300 active:scale-95 ${
                    isSelected ? 'text-[#F8F5EF]' : 'text-[#252522]/75 border border-[#252522]/15 hover:border-[#B66D4B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-[#252522]" transition={{ duration: reduce ? 0 : 0.5, ease: EASE }} />
                  )}
                  <span className="relative">{t.categories[category]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <p className="text-xs text-[#252522]/65 max-w-3xl mb-10">{t.replaceableNotice}</p>
          </Reveal>
          <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 items-start">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const asset = MEDIA_ASSETS[item.mediaId];
                return (
                  <motion.button
                    layout
                    key={item.id}
                    type="button"
                    data-cursor
                    initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.6, ease: EASE, delay: Math.min(idx, 8) * 0.04 }}
                    onClick={(e) => {
                      openerRef.current = e.currentTarget;
                      setDirection(1);
                      setLightboxIndex(idx);
                    }}
                    aria-label={asset?.alt[lang]}
                    className={`group text-start ${idx % 5 === 1 ? 'lg:mt-12' : ''}`}
                  >
                    <div className={`img-zoom relative ${RATIOS[idx % RATIOS.length]} rounded-sm`}>
                      <SmartImage mediaId={item.mediaId} lang={lang} className="absolute inset-0 w-full h-full" />
                    </div>
                    <div className="pt-3 space-y-1">
                      <p className="eyebrow">{t.categories[item.category]}</p>
                      <p className="text-xs text-[#252522]/70 line-clamp-2">{asset?.caption[lang]}</p>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {activeItem && activeAsset && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeAsset.alt[lang]}
            className="fixed inset-0 z-[70] bg-[#252522]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <button ref={closeRef} type="button" onClick={close} aria-label={t.closeLightbox} className="absolute top-4 end-4 w-12 h-12 grid place-items-center text-[#F8F5EF] rounded-full hover:bg-white/10 transition-colors active:scale-90">
              <X className="w-6 h-6" />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label={t.previous} className="hidden sm:grid absolute start-4 top-1/2 -translate-y-1/2 w-12 h-12 place-items-center text-[#F8F5EF] rounded-full border border-white/20 hover:bg-white/10 transition-colors active:scale-90">
              <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t.next} className="hidden sm:grid absolute end-4 top-1/2 -translate-y-1/2 w-12 h-12 place-items-center text-[#F8F5EF] rounded-full border border-white/20 hover:bg-white/10 transition-colors active:scale-90">
              <ChevronRight className="w-6 h-6 rtl:rotate-180" />
            </button>

            <div className="max-w-5xl w-full space-y-3 overflow-hidden">
              <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.div
                  key={activeItem.id}
                  custom={direction}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 80 }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -80 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: EASE }}
                  drag={reduce ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) step(1);
                    else if (info.offset.x > 70) step(-1);
                  }}
                  className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#252522] touch-pan-y"
                >
                  <img src={activeAsset.src} alt={activeAsset.alt[lang]} referrerPolicy="no-referrer" draggable={false} className="w-full h-full object-contain select-none" />
                </motion.div>
              </AnimatePresence>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E9DDCC]">
                <span>{t.categories[activeItem.category]} · {activeAsset.alt[lang]}</span>
                <span className="tabular-nums" aria-live="polite">{(lightboxIndex ?? 0) + 1} / {filteredItems.length}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
