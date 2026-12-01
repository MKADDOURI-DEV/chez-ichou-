import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ImageReveal, Reveal, SplitReveal } from '../components/motion/primitives';
import { SmartImage } from '../components/SmartImage';
import { OFFICIAL_AMENITIES_AND_SERVICES } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface AboutPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const t = TRANSLATIONS[lang].about;

  return (
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="heroValley" kicker={t.kicker} title={t.title} subtitle={t.lead} />

      <section className="py-24 md:py-32 bg-[#424B37] text-[#F8F5EF] grain">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {t.pillars.map((pillar) => (
            <Reveal key={pillar.number} className="grid grid-cols-12 gap-4 md:gap-10 items-baseline py-10 md:py-14 border-t border-[#F8F5EF]/15 last:border-b">
              <span className="col-span-3 md:col-span-2 font-editorial text-5xl md:text-7xl text-[#B66D4B] tabular-nums">{pillar.number}</span>
              <h2 className="col-span-9 md:col-span-4 font-editorial text-3xl md:text-4xl">{pillar.title}</h2>
              <p className="col-span-12 md:col-span-6 text-base leading-relaxed text-[#F8F5EF]/80">{pillar.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6">
            <ImageReveal className="aspect-[4/5] rounded-t-[999px] rounded-b-sm">
              <SmartImage mediaId="terracePool" lang={lang} showEditorialNote className="w-full h-full" />
            </ImageReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 space-y-7">
            <h2 className="display-md text-balance"><SplitReveal text={t.landscapeTitle} /></h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#252522]/80">{t.landscapeBody}</p></Reveal>
            <div className="pt-4 border-t border-[#252522]/15 space-y-3">
              <p className="eyebrow">{TRANSLATIONS[lang].rooms.amenitiesSectionTitle}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 text-sm text-[#252522]/85">
                {OFFICIAL_AMENITIES_AND_SERVICES.map((item, i) => (
                  <Reveal as="li" key={item.id} delay={(i % 6) * 0.04} className="flex items-center gap-2.5 py-2.5 border-b border-[#252522]/10">
                    <Check className="w-4 h-4 text-[#B66D4B] shrink-0" aria-hidden="true" />
                    <span>{item.label[lang]}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-4 pt-2">
                <button type="button" onClick={() => onNavigate('rooms')} className="btn btn-primary">
                  {t.ctaRooms}
                  <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => onNavigate('contact')} className="btn border border-[#252522]/30 text-[#252522] hover:text-[#F8F5EF] [&::before]:bg-[#252522]">
                  {t.ctaContact}
                  <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
