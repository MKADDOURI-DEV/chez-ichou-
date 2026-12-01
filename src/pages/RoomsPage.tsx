import React from 'react';
import { ArrowRight, Bath, Check, Flame, Snowflake, Sparkles, Wifi } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ImageReveal, Reveal, SplitReveal } from '../components/motion/primitives';
import { SmartImage } from '../components/SmartImage';
import { OFFICIAL_AMENITIES_AND_SERVICES, ROOMS_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface RoomsPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, roomSlug?: string) => void;
  onBookRoom: (roomId: string) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({ lang, onNavigate, onBookRoom }) => {
  const t = TRANSLATIONS[lang].rooms;

  const amenityIcons = [
    { Icon: Bath, label: t.amenityBath },
    { Icon: Snowflake, label: t.amenityAc },
    { Icon: Flame, label: t.amenityHeating },
    { Icon: Wifi, label: t.amenityWifi },
    { Icon: Sparkles, label: t.amenityLinens },
  ];

  return (
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="roomTadelakt" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

      <section className="py-10 border-b border-[#E9DDCC] bg-[#E9DDCC]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="p-5 bg-[#F8F5EF] border border-[#E9DDCC] rounded-sm text-sm text-[#252522]/80 max-w-3xl space-y-1">
              <p className="font-medium text-[#252522]">{t.directBookNotice}</p>
              <p className="text-xs">{t.editableNotice}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="display-md text-balance"><SplitReveal text={t.amenitiesSectionTitle} /></h2>
          </div>
          <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {OFFICIAL_AMENITIES_AND_SERVICES.map((item, i) => (
              <Reveal as="li" key={item.id} delay={(i % 6) * 0.04} className="flex items-center gap-3 py-3.5 border-b border-[#252522]/10 text-sm text-[#252522]/85">
                <Check className="w-4 h-4 text-[#B66D4B] shrink-0" aria-hidden="true" />
                <span>{item.label[lang]}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-28 md:space-y-40">
          {ROOMS_DATA.map((room, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article key={room.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => onNavigate('room-detail', room.slug)}
                    aria-label={room.name[lang]}
                    className="img-zoom block w-full text-start rounded-sm"
                  >
                    <ImageReveal className={idx % 3 === 1 ? 'aspect-[5/4]' : idx % 3 === 2 ? 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]' : 'aspect-[4/3]'} parallax={28}>
                      <SmartImage mediaId={room.imageId} lang={lang} showEditorialNote className="w-full h-full" />
                    </ImageReveal>
                  </button>
                </div>

                <div className={`lg:col-span-5 space-y-6 ${flip ? 'lg:order-1' : ''}`}>
                  <Reveal>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-editorial text-7xl md:text-8xl leading-none text-[#B66D4B]/25 tabular-nums">{room.number}</span>
                      <span className="eyebrow !text-[#252522]/55 !tracking-[0.2em]">{room.ratePlaceholder[lang]}</span>
                    </div>
                  </Reveal>
                  <h2 className="display-md"><SplitReveal text={room.name[lang]} /></h2>
                  <Reveal delay={0.08}><p className="text-base leading-relaxed text-[#252522]/78">{room.shortDescription[lang]}</p></Reveal>

                  <Reveal delay={0.12}>
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-5 border-t border-[#252522]/15 text-sm">
                      {[
                        [t.occupancyLabel, room.occupancyPlaceholder[lang]],
                        [t.bedLabel, room.bedConfigurationPlaceholder[lang]],
                        [t.sizeLabel, room.sizePlaceholder[lang]],
                        [t.viewLabel, room.viewAndBalconyStatus[lang]],
                      ].map(([dt, dd]) => (
                        <div key={dt}>
                          <dt className="eyebrow !text-[#252522]/50 !tracking-[0.18em]">{dt}</dt>
                          <dd className="font-medium mt-1">{dd}</dd>
                        </div>
                      ))}
                    </dl>
                  </Reveal>

                  <Reveal delay={0.16}>
                    <ul className="flex flex-wrap gap-2" aria-label={t.allAmenitiesTitle}>
                      {amenityIcons.map(({ Icon, label }) => (
                        <li key={label} className="group inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#424B37]/25 text-xs text-[#424B37] transition-colors duration-300 hover:bg-[#424B37] hover:text-[#F8F5EF]">
                          <Icon className="w-3.5 h-3.5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" aria-hidden="true" />
                          {label}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.2}>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                      <button type="button" onClick={() => onNavigate('room-detail', room.slug)} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                        {t.discoverRoom}
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => onBookRoom(room.id)} className="btn btn-primary !py-3 !px-6 !text-[11px]">
                        {t.bookThisRoom}
                        <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
