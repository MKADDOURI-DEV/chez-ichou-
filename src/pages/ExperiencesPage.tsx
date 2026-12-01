import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ImageReveal, Magnetic, Reveal, SplitReveal } from '../components/motion/primitives';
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
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="dadesGorges" kicker={t.kicker} title={t.title} subtitle={t.subtitle}>
        <Magnetic>
          <button type="button" onClick={() => onNavigate('contact')} className="btn btn-primary">
            {t.inquiryCta}
            <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
          </button>
        </Magnetic>
      </PageHero>

      <section className="py-24 md:py-36 grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-28 md:space-y-44">
          {EXPERIENCES_DATA.map((exp, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article key={exp.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                  <div className="img-zoom rounded-sm">
                    <ImageReveal className={idx % 2 ? 'aspect-[5/4]' : 'aspect-[4/3]'} parallax={34}>
                      <SmartImage mediaId={exp.imageId} lang={lang} showEditorialNote className="w-full h-full" />
                    </ImageReveal>
                  </div>
                </div>
                <div className={`lg:col-span-5 space-y-6 ${flip ? 'lg:order-1' : ''}`}>
                  <Reveal>
                    <p className="eyebrow tabular-nums">{exp.number} · {exp.subtitle[lang]}</p>
                  </Reveal>
                  <h2 className="display-md text-balance"><SplitReveal text={exp.title[lang]} /></h2>
                  <Reveal delay={0.08}><p className="text-base leading-relaxed text-[#252522]/78">{exp.description[lang]}</p></Reveal>
                  <Reveal delay={0.12}>
                    <ul className="flex flex-wrap gap-2 pt-2">
                      {exp.highlights.map((hl, i) => (
                        <li key={i} className="px-4 py-2 rounded-full border border-[#424B37]/25 text-xs text-[#424B37] transition-colors duration-300 hover:bg-[#424B37] hover:text-[#F8F5EF]">
                          {hl[lang]}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#424B37] text-[#F8F5EF]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start gap-6">
          <Compass className="w-8 h-8 text-[#E9DDCC] shrink-0 float-slow" aria-hidden="true" />
          <div className="space-y-3">
            <h2 className="display-md"><SplitReveal text={t.arrivalTipTitle} /></h2>
            <Reveal delay={0.1}><p className="text-base leading-relaxed text-[#F8F5EF]/85 max-w-3xl">{t.arrivalTipBody}</p></Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
