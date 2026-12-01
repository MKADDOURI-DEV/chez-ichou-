import React from 'react';
import { Check } from 'lucide-react';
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
    <div className="pt-20 md:pt-24">
      <section className="py-16 md:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522] leading-[1.1] text-balance">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#252522]/80">{t.lead}</p>
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              mediaId="heroValley"
              lang={lang}
              showEditorialNote
              className="w-full aspect-[4/3] rounded-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#E9DDCC]/35 border-y border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.pillars.map((pillar) => (
            <article key={pillar.number} className="p-8 bg-[#F8F5EF] border border-[#E9DDCC] rounded-sm space-y-4">
              <span className="text-xs font-semibold text-[#B66D4B] tabular-nums">
                {pillar.number}
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#252522]/80">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SmartImage
              mediaId="terracePool"
              lang={lang}
              showEditorialNote
              className="w-full aspect-[4/3] rounded-sm"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522] text-balance">
              {t.landscapeTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#252522]/80">{t.landscapeBody}</p>
            <div className="pt-2 border-t border-[#E9DDCC] space-y-3">
              <p className="text-xs font-semibold text-[#B66D4B]">
                {TRANSLATIONS[lang].rooms.amenitiesSectionTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#252522]/80">
                {OFFICIAL_AMENITIES_AND_SERVICES.map((item) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B66D4B] shrink-0" />
                    <span>{item.label[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('rooms')}
                className="px-6 py-3 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
              >
                {t.ctaRooms}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 border border-[#252522]/25 text-sm font-medium text-[#252522] rounded-sm hover:bg-[#252522] hover:text-[#F8F5EF] transition-colors"
              >
                {t.ctaContact}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
