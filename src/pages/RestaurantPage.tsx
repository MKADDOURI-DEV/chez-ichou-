import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ImageReveal, Magnetic, Reveal, SplitReveal } from '../components/motion/primitives';
import { SmartImage } from '../components/SmartImage';
import { RESTAURANT_MENU_SECTIONS } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface RestaurantPageProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const RestaurantPage: React.FC<RestaurantPageProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang].restaurant;

  return (
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="moroccanTable" kicker={t.kicker} title={t.title} subtitle={t.subtitle}>
        <Magnetic>
          <button type="button" onClick={onOpenBooking} className="btn btn-primary">
            {t.reserveTableCta}
            <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
          </button>
        </Magnetic>
      </PageHero>

      {/* Culinary pillars: large numbered editorial rows */}
      <section className="py-24 md:py-32 bg-[#424B37] text-[#F8F5EF] grain">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {t.highlights.map((item, i) => (
            <Reveal key={item.number} className="grid grid-cols-12 gap-4 md:gap-10 items-baseline py-10 md:py-14 border-t border-[#F8F5EF]/15 last:border-b">
              <span className="col-span-3 md:col-span-2 font-editorial text-5xl md:text-7xl text-[#B66D4B] tabular-nums">{item.number}</span>
              <h2 className="col-span-9 md:col-span-4 font-editorial text-3xl md:text-4xl">{item.title}</h2>
              <p className="col-span-12 md:col-span-6 text-base leading-relaxed text-[#F8F5EF]/80">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section className="py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <Reveal><p className="eyebrow">{t.menuKicker}</p></Reveal>
              <h2 className="display-lg text-balance"><SplitReveal text={t.menuTitle} /></h2>
            </div>
            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="p-4 bg-[#E9DDCC]/55 border border-[#E9DDCC] rounded-sm text-xs text-[#252522]/80">{t.menuEditableNotice}</div>
            </Reveal>
          </div>

          <div className="space-y-24">
            {RESTAURANT_MENU_SECTIONS.map((section, si) => (
              <div key={section.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-3">
                  <Reveal><p className="eyebrow !text-[#424B37] tabular-nums">0{si + 1}</p></Reveal>
                  <h3 className="display-md"><SplitReveal text={section.title[lang]} /></h3>
                  <Reveal delay={0.08}><p className="text-sm text-[#252522]/75">{section.subtitle[lang]}</p></Reveal>
                  <Reveal delay={0.12}><p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{section.serviceWindow[lang]}</p></Reveal>
                </div>
                <ul className="lg:col-span-8 border-t border-[#252522]/15">
                  {section.items.map((dish, di) => (
                    <Reveal as="li" key={dish.id} delay={Math.min(di, 4) * 0.05} className="group py-6 border-b border-[#252522]/12 flex items-start justify-between gap-6 transition-[padding] duration-500 hover:ps-3">
                      <div className="space-y-1.5 max-w-xl">
                        <p className="font-editorial text-2xl md:text-[1.7rem] leading-tight transition-colors duration-500 group-hover:text-[#B66D4B]">{dish.title[lang]}</p>
                        <p className="text-sm text-[#252522]/72 leading-relaxed">{dish.description[lang]}</p>
                      </div>
                      <p className="text-xs md:text-sm font-medium text-[#B66D4B] whitespace-nowrap tabular-nums pt-2">{dish.pricePlaceholder[lang]}</p>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-3 md:space-y-4">
          <ImageReveal className="aspect-[16/8] rounded-sm">
            <SmartImage mediaId="courtyardLounge" lang={lang} className="w-full h-full" />
          </ImageReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {['diningArt', 'diningFireplace', 'diningFlames', 'diningTable', 'diningSetting', 'diningPlate'].map((id) => (
              <ImageReveal key={id} className="aspect-[3/4] rounded-sm">
                <SmartImage mediaId={id} lang={lang} className="w-full h-full" />
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
