import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { alreadyLoaded } from '../components/motion/Loader';
import { EASE, Magnetic, SplitReveal } from '../components/motion/primitives';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingBar } from '../components/BookingBar';
import { GoogleMapsLocation } from '../components/GoogleMapsLocation';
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
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#252522]/90 via-[#252522]/30 to-[#252522]/55" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(182,109,75,.22),transparent_60%)]" />

        <motion.div
          className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-36 pb-28 md:pb-32"
          style={reduce ? undefined : { opacity: textOpacity }}
        >
          <div className="max-w-4xl space-y-7">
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
              className="text-base sm:text-lg leading-relaxed text-[#F8F5EF]/85 max-w-2xl"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: introDelay + 0.7 }}
            >
              {h.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4 pt-2"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: introDelay + 0.9 }}
            >
              <Magnetic>
                <button type="button" onClick={() => onOpenBooking()} className="btn btn-primary">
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
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-[#F8F5EF]/70"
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

      {/* 3. Short Introduction About Chez Ichou */}
      <section className="py-20 md:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
              {sec.introKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[42px] leading-[1.15] font-semibold text-[#252522] text-balance">
              {sec.introTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#252522]/80">{sec.introBody1}</p>
            <p className="text-base leading-relaxed text-[#252522]/80">{sec.introBody2}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] border-b border-[#B66D4B] pb-1 hover:text-[#B66D4B] transition-colors"
              >
                <span>{sec.introLink}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SmartImage
              mediaId="courtyardLounge"
              lang={lang}
              showEditorialNote
              className="w-full h-full min-h-[340px] lg:min-h-[460px] rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* 4. Featured Accommodation Section */}
      <section className="py-20 md:py-28 bg-[#E9DDCC]/35 border-y border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
                {sec.roomsKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522] text-balance">
                {sec.roomsTitle}
              </h2>
              <p className="text-base text-[#252522]/75">{sec.roomsSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#252522]/25 text-sm font-medium text-[#252522] rounded-sm hover:border-[#252522] hover:bg-[#252522] hover:text-[#F8F5EF] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>{sec.viewAllRooms}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="bg-[#F8F5EF] border border-[#E9DDCC] rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3]">
                  <SmartImage mediaId={room.imageId} lang={lang} className="w-full h-full" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#252522]/65 tabular-nums">
                      <span>{room.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.rooms.amenityBath}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.rooms.amenityAc}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.rooms.amenityLinens}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#252522]">
                      {room.name[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#252522]/75">
                      {room.shortDescription[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E9DDCC] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('room-detail', room.slug)}
                      className="text-sm font-medium text-[#252522] hover:text-[#B66D4B] transition-colors"
                    >
                      {t.rooms.discoverRoom}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="text-sm font-medium text-[#B66D4B] hover:underline underline-offset-4"
                    >
                      {t.rooms.bookThisRoom}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Restaurant & Moroccan Gastronomy Section */}
      <section className="py-20 md:py-28 bg-[#424B37] text-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <SmartImage
              mediaId="moroccanTable"
              lang={lang}
              showEditorialNote
              className="w-full h-full min-h-[340px] lg:min-h-[440px] rounded-sm"
            />
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#E9DDCC]">
              {sec.diningKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[42px] leading-[1.15] font-semibold text-balance">
              {sec.diningTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#F8F5EF]/85">{sec.diningBody}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-[#F8F5EF]/15 text-sm">
              <div>
                <p className="font-editorial text-xl text-[#E9DDCC]">
                  {t.restaurant.highlights[0].title}
                </p>
              </div>
              <div>
                <p className="font-editorial text-xl text-[#E9DDCC]">
                  {t.restaurant.highlights[1].title}
                </p>
              </div>
              <div>
                <p className="font-editorial text-xl text-[#E9DDCC]">
                  {t.restaurant.highlights[2].title}
                </p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('restaurant')}
                className="px-6 py-3 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
              >
                {sec.diningCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Experiences & Activities Section */}
      <section className="py-20 md:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
                {sec.expKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522] text-balance">
                {sec.expTitle}
              </h2>
              <p className="text-base text-[#252522]/75">{sec.expSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experiences')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] border-b border-[#B66D4B] pb-1 hover:text-[#B66D4B] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>{sec.expCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredExperiences.map((exp, idx) => (
              <article
                key={exp.id}
                className={`border border-[#E9DDCC] rounded-sm overflow-hidden bg-white grid grid-cols-1 sm:grid-cols-12 ${
                  idx === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div className={idx === 0 ? 'sm:col-span-6 aspect-[4/3] sm:aspect-auto' : 'sm:col-span-5 aspect-[4/3] sm:aspect-auto'}>
                  <SmartImage mediaId={exp.imageId} lang={lang} className="w-full h-full min-h-[220px]" />
                </div>
                <div className={`${idx === 0 ? 'sm:col-span-6 p-7 md:p-10' : 'sm:col-span-7 p-6'} flex flex-col justify-center space-y-3`}>
                  <span className="text-xs font-medium text-[#B66D4B] tabular-nums">
                    {exp.number} · {exp.subtitle[lang]}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#252522]">
                    {exp.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#252522]/75">
                    {exp.description[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Stunning Image Gallery Preview */}
      <section className="py-20 md:py-24 bg-[#E9DDCC]/35 border-y border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
                {sec.galleryKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522]">
                {sec.galleryTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] border-b border-[#B66D4B] pb-1 hover:text-[#B66D4B] transition-colors self-start sm:self-auto"
            >
              <span>{sec.galleryCta}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {['terracePool', 'dadesGorges', 'roomTadelakt', 'moroccanTable'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group aspect-[4/3] rounded-sm overflow-hidden border border-[#E9DDCC] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B]"
              >
                <SmartImage
                  mediaId={id}
                  lang={lang}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Verified Guest Feedback & Platforms */}
      <section className="py-20 md:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
              {sec.reviewsKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522] text-balance">
              {sec.reviewsTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#252522]/75">{sec.reviewsBody}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#252522] border-b border-[#B66D4B] pb-1 hover:text-[#B66D4B] transition-colors"
              >
                <span>{sec.reviewsCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {OFFICIAL_REVIEW_PLATFORMS.map((platform) => (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-white border border-[#E9DDCC] rounded-sm hover:border-[#B66D4B] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#252522]">
                    {platform.name}
                  </p>
                  <p className="text-xs text-[#252522]/70 mt-1">{platform.label[lang]}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B66D4B]">
                  <span>{t.reviews.openPlatform}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Location & Contact Section */}
      <section className="py-20 md:py-24 bg-[#E9DDCC]/35 border-t border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">
              {sec.locationKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522]">
              {sec.locationTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#252522]/80">{sec.locationBody}</p>

            <div className="space-y-3 pt-2 text-sm text-[#252522]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B66D4B] mt-1 shrink-0" />
                <div>
                  <span className="block">{PROPERTY_INFO.address}</span>
                  <span dir="ltr" className="text-xs text-[#252522]/65 tabular-nums">
                    GPS: {PROPERTY_INFO.gps.display} · {PROPERTY_INFO.plusCode}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B66D4B] shrink-0" />
                <a href={PROPERTY_INFO.phoneHref} dir="ltr" className="hover:text-[#B66D4B] tabular-nums">
                  {PROPERTY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B66D4B] shrink-0" />
                <a href={`mailto:${PROPERTY_INFO.email}`} className="hover:text-[#B66D4B]">
                  {PROPERTY_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={PROPERTY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#424B37] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#333B2A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.whatsappButton}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 border border-[#252522]/25 text-sm font-medium text-[#252522] rounded-sm hover:bg-[#252522] hover:text-[#F8F5EF] transition-colors"
              >
                {sec.locationCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GoogleMapsLocation lang={lang} heightClassName="h-[360px] md:h-[420px]" />
          </div>
        </div>
      </section>

      {/* 10. Pre-Footer Direct Booking CTA */}
      <section className="py-16 md:py-20 bg-[#252522] text-[#F8F5EF] border-b border-[#F8F5EF]/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#E9DDCC]/80">
            {sec.footerCtaKicker}
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-balance">
            {sec.footerCtaTitle}
          </h2>
          <p className="text-base text-[#E9DDCC]/85 max-w-2xl mx-auto">{sec.footerCtaBody}</p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-8 py-4 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
            >
              {sec.footerCtaButton}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
