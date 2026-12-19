import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { alreadyLoaded } from '../components/motion/Loader';
import { EASE, ImageReveal, Magnetic, Reveal, SplitReveal } from '../components/motion/primitives';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingBar } from '../components/BookingBar';
import { GoogleMapsLocation } from '../components/GoogleMapsLocation';
import { HeroVideo } from '../components/HeroVideo';
import { SmartImage } from '../components/SmartImage';
import {
  EXPERIENCES_DATA,
  OFFICIAL_REVIEW_PLATFORMS,
  PROPERTY_INFO,
  ROOMS_DATA,
} from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { BookingDraft, Language, PageRoute } from '../types';

interface HomePageProps {
  lang: Language;
  bookingDraft: BookingDraft;
  onChangeBookingDraft: (next: BookingDraft) => void;
  onOpenBooking: (roomId?: string) => void;
  onNavigate: (route: PageRoute, roomSlug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  bookingDraft,
  onChangeBookingDraft,
  onOpenBooking,
  onNavigate,
}) => {
  const t = TRANSLATIONS[lang];
  const h = t.hero;
  const sec = t.home;
  const featuredRooms = ROOMS_DATA.slice(0, 3);
  const featuredExperiences = EXPERIENCES_DATA.slice(0, 4);

  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  // Wait for the branded loader on first visit of the session
  const [introDelay] = useState(() => (alreadyLoaded() ? 0.15 : 1.9));

  return (
    <div>
      {/* 1. Cinematic Hero */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-end bg-[#252522] text-[#F8F5EF] overflow-hidden">
        <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
          <SmartImage
            mediaId="heroValley"
            lang={lang}
            priority
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
          />
          <HeroVideo src="/videos/hero-tour.mp4" poster="/images/exterior/piscine-nuit.jpg" reduceMotion={!!reduce} />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#252522]/95 via-[#252522]/55 to-[#252522]/60 sm:from-[#252522]/90 sm:via-[#252522]/30 sm:to-[#252522]/55" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(182,109,75,.22),transparent_60%)]" />

        <motion.div
          className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-32 pb-24 sm:pt-36 sm:pb-28 md:pb-32"
          style={reduce ? undefined : { opacity: textOpacity }}
        >
          <div className="max-w-4xl space-y-5 sm:space-y-7">
            <motion.p
              className="eyebrow !text-[#E9DDCC]"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: introDelay }}
            >
              {h.locationLine}
            </motion.p>

            <h1 className="display-lg text-balance text-[#F8F5EF]">
              <SplitReveal text={h.headline} immediate delay={introDelay + 0.1} />
            </h1>

            <motion.p
              className="text-[15px] sm:text-lg leading-relaxed text-[#F8F5EF]/95 max-w-2xl [text-shadow:0_1px_12px_rgba(0,0,0,.55)]"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: introDelay + 0.7 }}
            >
              {h.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 [&_.btn]:justify-center [&_.btn]:!px-5 sm:[&_.btn]:!px-[1.9rem] [&_.btn]:!py-3.5 sm:[&_.btn]:!py-4"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: introDelay + 0.9 }}
            >
              <Magnetic className="max-sm:!block max-sm:w-full">
                <button type="button" onClick={() => onOpenBooking()} className="btn btn-primary max-sm:w-full">
                  {h.ctaBook}
                  <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                </button>
              </Magnetic>
              <button type="button" onClick={() => onNavigate('rooms')} className="btn btn-ghost">
                {h.ctaRooms}
                <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-3 text-[#F8F5EF]/70"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: introDelay + 1.4, duration: 1 }}
        >
          <span className="eyebrow !text-[#F8F5EF]/70 !tracking-[0.35em]">Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/20">
            <span className="scroll-cue-line absolute inset-0 bg-[#F8F5EF]" />
          </span>
        </motion.div>
      </section>

      {/* 2. Integrated Booking Search Bar */}
      <BookingBar
        lang={lang}
        draft={bookingDraft}
        onChange={onChangeBookingDraft}
        onSubmit={() => onOpenBooking()}
      />

      {/* 3. Editorial introduction: asymmetric, overlapping imagery */}
      <section className="py-24 md:py-36 bg-[#F8F5EF] grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-7">
            <Reveal><p className="eyebrow">{sec.introKicker}</p></Reveal>
            <h2 className="display-md text-balance">
              <SplitReveal text={sec.introTitle} />
            </h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/80">{sec.introBody1}</p></Reveal>
            <Reveal delay={0.18}><p className="text-base leading-relaxed text-[#252522]/80">{sec.introBody2}</p></Reveal>
            <Reveal delay={0.25}>
              <button type="button" onClick={() => onNavigate('about')} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                <span>{sec.introLink}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-7 relative lg:ps-10">
            <ImageReveal className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-t-[999px] rounded-b-sm">
              <SmartImage mediaId="courtyardLounge" lang={lang} className="w-full h-full" />
            </ImageReveal>
            <div className="hidden md:block absolute -bottom-14 start-0 lg:-start-6 w-[42%] float-slow">
              <ImageReveal className="aspect-square rounded-sm shadow-[0_30px_60px_-30px_rgba(37,37,34,.55)] border-[6px] border-[#F8F5EF]" parallax={18}>
                <SmartImage mediaId="terracePool" lang={lang} className="w-full h-full" />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured accommodation: alternating asymmetric rows */}
      <section className="py-24 md:py-32 bg-[#E9DDCC]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
            <div className="max-w-2xl space-y-4">
              <Reveal><p className="eyebrow">{sec.roomsKicker}</p></Reveal>
              <h2 className="display-lg text-balance"><SplitReveal text={sec.roomsTitle} /></h2>
              <Reveal delay={0.1}><p className="text-base text-[#252522]/75">{sec.roomsSubtitle}</p></Reveal>
            </div>
            <Reveal>
              <button type="button" onClick={() => onNavigate('rooms')} className="btn btn-dark whitespace-nowrap">
                {sec.viewAllRooms}
                <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          <div className="space-y-24 md:space-y-36">
            {featuredRooms.map((room, idx) => {
              const flip = idx % 2 === 1;
              return (
                <article key={room.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate('room-detail', room.slug)}
                      aria-label={room.name[lang]}
                      className="img-zoom block w-full text-start rounded-sm"
                    >
                      <ImageReveal className={`aspect-[4/3] ${idx === 1 ? 'lg:aspect-[5/4]' : ''}`} parallax={30}>
                        <SmartImage mediaId={room.imageId} lang={lang} className="w-full h-full" />
                      </ImageReveal>
                    </button>
                  </div>
                  <div className={`lg:col-span-4 space-y-5 ${flip ? 'lg:order-1 lg:col-start-2' : 'lg:col-start-9'}`}>
                    <Reveal>
                      <span className="font-editorial text-7xl md:text-8xl leading-none text-[#B66D4B]/25 tabular-nums">{room.number}</span>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <p className="eyebrow !text-[#252522]/60 !tracking-[0.2em] flex flex-wrap gap-x-2">
                        <span>{t.rooms.amenityBath}</span><span aria-hidden="true">·</span>
                        <span>{t.rooms.amenityAc}</span><span aria-hidden="true">·</span>
                        <span>{t.rooms.amenityLinens}</span>
                      </p>
                    </Reveal>
                    <h3 className="display-md"><SplitReveal text={room.name[lang]} /></h3>
                    <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/75">{room.shortDescription[lang]}</p></Reveal>
                    <Reveal delay={0.15}>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
                        <button type="button" onClick={() => onNavigate('room-detail', room.slug)} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                          {t.rooms.discoverRoom}
                          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => onOpenBooking(room.id)} className="btn btn-primary !py-3 !px-6 !text-[11px]">
                          {t.rooms.bookThisRoom}
                          <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </Reveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Restaurant & Moroccan gastronomy */}
      <section className="relative py-24 md:py-36 bg-[#424B37] text-[#F8F5EF] overflow-hidden">
        <div aria-hidden="true" className="absolute -top-32 -end-32 w-[28rem] h-[28rem] rounded-full bg-[#B66D4B]/15 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-5 grid-rows-2 gap-3 h-[26rem] sm:h-[34rem] lg:h-[38rem]">
              <ImageReveal className="col-span-3 row-span-2 rounded-sm lg:rounded-es-[6rem]">
                <SmartImage mediaId="diningRug" lang={lang} className="w-full h-full" />
              </ImageReveal>
              <ImageReveal className="col-span-2 rounded-sm">
                <SmartImage mediaId="diningSetting" lang={lang} className="w-full h-full" />
              </ImageReveal>
              <ImageReveal className="col-span-2 rounded-sm">
                <SmartImage mediaId="diningPlate" lang={lang} className="w-full h-full" />
              </ImageReveal>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2 space-y-7">
            <Reveal><p className="eyebrow !text-[#E9DDCC]">{sec.diningKicker}</p></Reveal>
            <h2 className="display-md text-balance"><SplitReveal text={sec.diningTitle} /></h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#F8F5EF]/85">{sec.diningBody}</p></Reveal>
            <ul className="border-t border-[#F8F5EF]/15">
              {[0, 1, 2].map((i) => (
                <Reveal as="li" key={i} delay={0.08 * i} className="flex items-baseline gap-5 py-4 border-b border-[#F8F5EF]/15">
                  <span className="font-editorial text-sm text-[#E9DDCC]/60 tabular-nums">0{i + 1}</span>
                  <span className="font-editorial text-2xl text-[#E9DDCC]">{t.restaurant.highlights[i].title}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <button type="button" onClick={() => onNavigate('restaurant')} className="btn btn-primary">
                {sec.diningCta}
                <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Cinematic full-width band (Dadès Valley) */}
      <CinemaBand lang={lang} label={h.locationLine} />

      {/* 7. Experiences: staggered asymmetric image cards */}
      <section className="py-24 md:py-36 bg-[#F8F5EF] grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <Reveal><p className="eyebrow">{sec.expKicker}</p></Reveal>
              <h2 className="display-lg text-balance"><SplitReveal text={sec.expTitle} /></h2>
              <Reveal delay={0.1}><p className="text-base text-[#252522]/75">{sec.expSubtitle}</p></Reveal>
            </div>
            <Reveal>
              <button type="button" onClick={() => onNavigate('experiences')} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide whitespace-nowrap">
                {sec.expCta}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {featuredExperiences.map((exp, idx) => {
              const layout = [
                'md:col-span-7 aspect-[4/3]',
                'md:col-span-5 md:mt-24 aspect-[4/5]',
                'md:col-span-5 md:-mt-12 aspect-[4/5]',
                'md:col-span-7 md:mt-12 aspect-[4/3]',
              ][idx] ?? 'md:col-span-6 aspect-[4/3]';
              return (
                <Reveal key={exp.id} className={layout.split(' ').filter((c) => c.startsWith('md:col') || c.startsWith('md:mt') || c.startsWith('md:-mt')).join(' ')}>
                  <button
                    type="button"
                    onClick={() => onNavigate('experiences')}
                    className={`img-zoom group relative block w-full text-start rounded-sm overflow-hidden ${layout.split(' ').find((c) => c.startsWith('aspect'))}`}
                  >
                    <SmartImage mediaId={exp.imageId} lang={lang} className="absolute inset-0 w-full h-full" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#252522]/85 via-[#252522]/10 to-transparent transition-opacity duration-700 group-hover:from-[#252522]/90" />
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-[#F8F5EF] space-y-2 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
                      <span className="eyebrow !text-[#E9DDCC] tabular-nums">{exp.number} · {exp.subtitle[lang]}</span>
                      <h3 className="font-editorial text-2xl md:text-4xl leading-tight">{exp.title[lang]}</h3>
                      <p className="text-sm leading-relaxed text-[#F8F5EF]/80 max-w-md [@media(hover:hover)_and_(min-width:48rem)]:max-h-0 [@media(hover:hover)_and_(min-width:48rem)]:opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100 overflow-hidden transition-[max-height,opacity] duration-700">
                        {exp.description[lang]}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Gallery preview: varied ratios */}
      <section className="py-24 md:py-32 bg-[#E9DDCC]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <Reveal><p className="eyebrow">{sec.galleryKicker}</p></Reveal>
              <h2 className="display-md"><SplitReveal text={sec.galleryTitle} /></h2>
            </div>
            <Reveal>
              <button type="button" onClick={() => onNavigate('gallery')} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                {sec.galleryCta}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 items-start">
            {[
              { id: 'terracePool', cls: 'aspect-[3/4]' },
              { id: 'dadesGorges', cls: 'aspect-square lg:mt-14' },
              { id: 'roomTadelakt', cls: 'aspect-[4/5] lg:-mt-6' },
              { id: 'moroccanTable', cls: 'aspect-[3/4] lg:mt-10' },
            ].map((g, i) => (
              <Reveal key={g.id} delay={i * 0.07}>
                <button type="button" onClick={() => onNavigate('gallery')} className={`img-zoom relative block w-full ${g.cls} rounded-sm`}>
                  <SmartImage mediaId={g.id} lang={lang} className="absolute inset-0 w-full h-full" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Guest feedback platforms (real links only) */}
      <section className="py-24 md:py-32 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <Reveal><p className="eyebrow">{sec.reviewsKicker}</p></Reveal>
            <h2 className="display-md text-balance"><SplitReveal text={sec.reviewsTitle} /></h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/75">{sec.reviewsBody}</p></Reveal>
            <Reveal delay={0.15}>
              <button type="button" onClick={() => onNavigate('reviews')} className="link-underline inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
                {sec.reviewsCta}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
          <ul className="lg:col-span-7 border-t border-[#252522]/15">
            {OFFICIAL_REVIEW_PLATFORMS.map((platform, i) => (
              <Reveal as="li" key={platform.id} delay={i * 0.08} className="border-b border-[#252522]/15">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-8 md:py-10 transition-[padding] duration-500 hover:ps-4"
                >
                  <div>
                    <p className="font-editorial text-3xl md:text-5xl transition-colors duration-500 group-hover:text-[#B66D4B]">{platform.name}</p>
                    <p className="text-sm text-[#252522]/65 mt-2">{platform.label[lang]}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B66D4B] shrink-0">
                    <span className="hidden sm:inline">{t.reviews.openPlatform}</span>
                    <span className="grid place-items-center w-11 h-11 rounded-full border border-[#B66D4B]/40 transition-colors duration-500 group-hover:bg-[#B66D4B] group-hover:text-[#F8F5EF]">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Location & contact */}
      <section className="py-24 md:py-32 bg-[#E9DDCC]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-7">
            <Reveal><p className="eyebrow">{sec.locationKicker}</p></Reveal>
            <h2 className="display-md"><SplitReveal text={sec.locationTitle} /></h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/80">{sec.locationBody}</p></Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-4 text-sm text-[#252522]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B66D4B] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block">{PROPERTY_INFO.address}</span>
                    <span dir="ltr" className="text-xs text-[#252522]/65 tabular-nums">GPS: {PROPERTY_INFO.gps.display} · {PROPERTY_INFO.plusCode}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B66D4B] shrink-0" aria-hidden="true" />
                  <a href={PROPERTY_INFO.phoneHref} dir="ltr" className="link-underline tabular-nums">{PROPERTY_INFO.phoneDisplay}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B66D4B] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${PROPERTY_INFO.email}`} className="link-underline">{PROPERTY_INFO.email}</a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href={PROPERTY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark relative">
                  <span className="relative grid place-items-center">
                    <span aria-hidden="true" className="absolute inline-flex w-5 h-5 rounded-full bg-[#B66D4B]/60 animate-ping motion-reduce:hidden" />
                    <MessageCircle className="relative w-4 h-4" aria-hidden="true" />
                  </span>
                  {t.contact.whatsappButton}
                </a>
                <button type="button" onClick={() => onNavigate('contact')} className="btn border border-[#252522]/30 text-[#252522] hover:text-[#F8F5EF] [&::before]:bg-[#252522]">
                  {sec.locationCta}
                  <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="rounded-sm overflow-hidden shadow-[0_40px_80px_-50px_rgba(37,37,34,.6)]">
              <GoogleMapsLocation lang={lang} heightClassName="h-[360px] md:h-[460px]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Final immersive booking CTA */}
      <FinalCta lang={lang} kicker={sec.footerCtaKicker} title={sec.footerCtaTitle} body={sec.footerCtaBody} button={sec.footerCtaButton} onBook={() => onOpenBooking()} />
    </div>
  );
};

/** Full-width parallax image band with a centered location line. */
const CinemaBand: React.FC<{ lang: Language; label: string }> = ({ lang, label }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return (
    <section ref={ref} className="relative h-[70svh] min-h-[420px] overflow-hidden bg-[#252522]">
      <motion.div className="absolute inset-x-0 -inset-y-[14%] will-change-transform" style={reduce ? undefined : { y }}>
        <SmartImage mediaId="dadesGorges" lang={lang} className="w-full h-full" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[#252522]/45" />
      <div className="relative h-full grid place-items-center px-6 text-center">
        <p className="display-md text-[#F8F5EF] max-w-3xl text-balance">
          <SplitReveal text={label} />
        </p>
      </div>
    </section>
  );
};

/** Closing booking call-to-action over a parallax photograph. */
const FinalCta: React.FC<{
  lang: Language;
  kicker: string;
  title: string;
  body: string;
  button: string;
  onBook: () => void;
}> = ({ lang, kicker, title, body, button, onBook }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '0%']);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#252522] text-[#F8F5EF]">
      <motion.div aria-hidden="true" className="absolute inset-x-0 -inset-y-[10%] opacity-45 will-change-transform" style={reduce ? undefined : { y }}>
        <SmartImage mediaId="heroValley" lang={lang} className="w-full h-full" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#252522] via-[#252522]/60 to-[#252522]/80" />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 py-32 md:py-48 text-center space-y-7">
        <Reveal><p className="eyebrow !text-[#E9DDCC]">{kicker}</p></Reveal>
        <h2 className="display-lg text-balance"><SplitReveal text={title} /></h2>
        <Reveal delay={0.1}><p className="text-base md:text-lg text-[#E9DDCC]/85 max-w-2xl mx-auto">{body}</p></Reveal>
        <Reveal delay={0.2}>
          <Magnetic>
            <button type="button" onClick={onBook} className="btn btn-primary !px-10 !py-5">
              {button}
              <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
            </button>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};
