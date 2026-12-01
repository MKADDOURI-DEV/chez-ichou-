import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Bath, ChevronLeft, ChevronRight, Flame, Snowflake, Sparkles, Wifi } from 'lucide-react';
import { EASE, Reveal, SplitReveal } from '../components/motion/primitives';
import { SmartImage } from '../components/SmartImage';
import { ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface RoomDetailPageProps {
  lang: Language;
  roomSlug: string;
  onNavigate: (route: PageRoute, roomSlug?: string) => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomDetailPage: React.FC<RoomDetailPageProps> = ({ lang, roomSlug, onNavigate, onBookRoom }) => {
  const t = TRANSLATIONS[lang].rooms;
  const room = ROOMS_DATA.find((r) => r.slug === roomSlug) ?? ROOMS_DATA[0];
  const otherRooms = ROOMS_DATA.filter((r) => r.id !== room.id).slice(0, 3);
  const reduce = useReducedMotion();

  const images = [room.imageId, ...room.galleryImageIds];
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [room.id]);
  const go = (d: number) => setActive((i) => (i + d + images.length) % images.length);

  const amenities = [
    { Icon: Bath, label: t.amenityBath },
    { Icon: Snowflake, label: t.amenityAc },
    { Icon: Flame, label: t.amenityHeating },
    { Icon: Wifi, label: t.amenityWifi },
    { Icon: Sparkles, label: t.amenityLinens },
  ];

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-16 space-y-20">
        <button type="button" onClick={() => onNavigate('rooms')} className="link-underline inline-flex items-center gap-2 text-sm font-medium text-[#252522]/80">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.backToRooms}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#E9DDCC]/60">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={images[active] + active}
                  className="absolute inset-0"
                  initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <SmartImage mediaId={images[active]} lang={lang} showEditorialNote priority={active === 0} className="w-full h-full" />
                </motion.div>
              </AnimatePresence>
              {images.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute start-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-[#F8F5EF]/90 text-[#252522] backdrop-blur transition-transform hover:scale-110 active:scale-90">
                    <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute end-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-[#F8F5EF]/90 text-[#252522] backdrop-blur transition-transform hover:scale-110 active:scale-90">
                    <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                  </button>
                  <span className="absolute bottom-3 end-3 px-3 py-1 rounded-full bg-[#252522]/70 text-[#F8F5EF] text-xs tabular-nums" aria-live="polite">
                    {active + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((id, i) => (
                  <button
                    key={`${id}-${i}`}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Image ${i + 1}`}
                    aria-current={i === active}
                    className={`img-zoom relative aspect-[4/3] rounded-sm transition-[opacity,box-shadow] duration-500 ${
                      i === active ? 'opacity-100 ring-2 ring-[#B66D4B] ring-offset-2 ring-offset-[#F8F5EF]' : 'opacity-55 hover:opacity-100'
                    }`}
                  >
                    <SmartImage mediaId={id} lang={lang} className="absolute inset-0 w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sticky info panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="space-y-3">
              <Reveal><p className="eyebrow tabular-nums">{room.number} / 10 · {room.category[lang]}</p></Reveal>
              <h1 className="display-md text-balance"><SplitReveal text={room.name[lang]} immediate /></h1>
              <Reveal delay={0.1}><p className="text-sm font-medium text-[#424B37]">{room.ratePlaceholder[lang]}</p></Reveal>
            </div>

            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/80">{room.fullDescription[lang]}</p></Reveal>

            <Reveal delay={0.15}>
              <div className="pt-6 border-t border-[#252522]/15 space-y-5">
                <h2 className="font-editorial text-2xl">{t.allAmenitiesTitle}</h2>
                <dl className="text-sm">
                  {[
                    [t.occupancyLabel, room.occupancyPlaceholder[lang]],
                    [t.bedLabel, room.bedConfigurationPlaceholder[lang]],
                    [t.sizeLabel, room.sizePlaceholder[lang]],
                    [t.viewLabel, room.viewAndBalconyStatus[lang]],
                  ].map(([dt, dd]) => (
                    <div key={dt} className="flex justify-between gap-4 border-b border-[#252522]/10 py-3">
                      <dt className="text-[#252522]/60">{dt}</dt>
                      <dd className="font-medium text-end">{dd}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="grid grid-cols-2 gap-3 text-xs text-[#424B37]">
                  {amenities.map(({ Icon, label }, i) => (
                    <li key={label} className={`group flex items-center gap-2.5 ${i === amenities.length - 1 ? 'col-span-2' : ''}`}>
                      <span className="grid place-items-center w-9 h-9 rounded-full border border-[#424B37]/25 transition-colors duration-300 group-hover:bg-[#424B37] group-hover:text-[#F8F5EF]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <button type="button" onClick={() => onBookRoom(room.id)} className="btn btn-primary w-full justify-center !py-5">
              {t.bookThisRoom}
              <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Other rooms */}
        <div className="pt-16 border-t border-[#252522]/15 space-y-10">
          <h2 className="display-md"><SplitReveal text={t.otherRoomsTitle} /></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {otherRooms.map((other, i) => (
              <Reveal key={other.id} delay={i * 0.08} className={i === 1 ? 'md:mt-12' : ''}>
                <button type="button" onClick={() => onNavigate('room-detail', other.slug)} className="group block w-full text-start">
                  <div className="img-zoom relative aspect-[4/5] rounded-sm">
                    <SmartImage mediaId={other.imageId} lang={lang} className="absolute inset-0 w-full h-full" />
                  </div>
                  <div className="pt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="eyebrow tabular-nums">{other.number}</p>
                      <p className="font-editorial text-2xl mt-1">{other.name[lang]}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#B66D4B] transition-transform duration-500 group-hover:translate-x-1.5 rtl:rotate-180 rtl:group-hover:-translate-x-1.5" aria-hidden="true" />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
