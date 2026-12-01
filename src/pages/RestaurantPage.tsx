import React from 'react';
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
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      {/* Hero Split */}
      <section className="py-16 md:py-24 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522] leading-[1.1] text-balance">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#252522]/80">{t.subtitle}</p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-6 py-3.5 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
            >
              {t.reserveTableCta}
            </button>
          </div>
          <div className="lg:col-span-6">
            <SmartImage
              mediaId="moroccanTable"
              lang={lang}
              showEditorialNote
              className="w-full aspect-[4/3] rounded-sm border border-[#E9DDCC]"
            />
          </div>
        </div>
      </section>

      {/* Culinary Pillars */}
      <section className="py-14 md:py-20 bg-[#E9DDCC]/35 border-b border-[#E9DDCC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.highlights.map((item) => (
            <article key={item.number} className="p-7 bg-[#F8F5EF] border border-[#E9DDCC] rounded-sm space-y-3">
              <span className="text-xs font-semibold text-[#B66D4B] tabular-nums">
                {item.number}
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#252522]/80">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Editable Menu Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.menuKicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#252522]">
              {t.menuTitle}
            </h2>
            <div className="p-4 bg-[#E9DDCC]/45 border border-[#E9DDCC] rounded-sm text-xs text-[#252522]/80">
              {t.menuEditableNotice}
            </div>
          </div>

          <div className="space-y-12">
            {RESTAURANT_MENU_SECTIONS.map((section) => (
              <div key={section.id} className="bg-white border border-[#E9DDCC] rounded-sm p-6 sm:p-8 space-y-6">
                <div className="border-b border-[#E9DDCC] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#252522]">
                      {section.title[lang]}
                    </h3>
                    <p className="text-sm text-[#252522]/75 mt-1">{section.subtitle[lang]}</p>
                  </div>
                  <p className="text-xs font-medium text-[#424B37]">
                    {section.serviceWindow[lang]}
                  </p>
                </div>

                <div className="divide-y divide-[#E9DDCC]/70">
                  {section.items.map((dish) => (
                    <div
                      key={dish.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1 max-w-2xl">
                        <p className="font-editorial text-xl font-semibold text-[#252522]">
                          {dish.title[lang]}
                        </p>
                        <p className="text-xs sm:text-sm text-[#252522]/75">
                          {dish.description[lang]}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#B66D4B] whitespace-nowrap tabular-nums">
                        {dish.pricePlaceholder[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
