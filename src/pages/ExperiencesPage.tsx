import React from 'react';
import { Compass } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { EXPERIENCES_DATA } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface ExperiencesPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({ lang, onNavigate }) => {
  const t = TRANSLATIONS[lang].experiences;

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      {/* Page Header */}
      <section className="py-14 md:py-20 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522] leading-[1.1] text-balance">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg text-[#252522]/80">{t.subtitle}</p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
            >
              {t.inquiryCta}
            </button>
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              mediaId="dadesGorges"
              lang={lang}
              showEditorialNote
              className="w-full aspect-[4/3] rounded-sm border border-[#E9DDCC]"
            />
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          {EXPERIENCES_DATA.map((exp) => (
            <article
              key={exp.id}
              className="bg-white border border-[#E9DDCC] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3]">
                <SmartImage
                  mediaId={exp.imageId}
                  lang={lang}
                  showEditorialNote
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#B66D4B] tabular-nums">
                    {exp.number} · {exp.subtitle[lang]}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#252522]">
                    {exp.title[lang]}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#252522]/80">
                    {exp.description[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E9DDCC] flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#424B37]">
                  {exp.highlights.map((hl, idx) => (
                    <span key={idx}>· {hl[lang]}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Arrival Tip */}
      <section className="py-12 bg-[#424B37] text-[#F8F5EF]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start gap-4">
          <Compass className="w-6 h-6 text-[#E9DDCC] shrink-0 mt-1" />
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl font-semibold">{t.arrivalTipTitle}</h2>
            <p className="text-sm leading-relaxed text-[#F8F5EF]/85">{t.arrivalTipBody}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
