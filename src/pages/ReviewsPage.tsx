import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal, SplitReveal } from '../components/motion/primitives';
import { toast } from '../components/motion/Toast';
import { OFFICIAL_REVIEW_PLATFORMS, PROPERTY_INFO } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface ReviewsPageProps {
  lang: Language;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].reviews;
  const [name, setName] = useState('');
  const [stayDate, setStayDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast(`${t.formName} / ${t.formMessage} *`, 'error');
      return;
    }
    setSubmitted(true);
    toast(t.formSuccess, 'success');
  };

  const mailtoFeedback = `mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
    `Guest Feedback – ${name}`
  )}&body=${encodeURIComponent(`Guest: ${name}\nStay Dates: ${stayDate}\n\n${message}`)}`;

  return (
    <div className="bg-[#F8F5EF]">
      <PageHero lang={lang} mediaId="courtyardLounge" kicker={t.kicker} title={t.title} subtitle={t.subtitle} />

      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-24">
          <Reveal>
            <div className="p-6 sm:p-8 bg-[#E9DDCC]/45 border border-[#E9DDCC] rounded-sm flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#424B37] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 className="font-editorial text-2xl">{t.integrityTitle}</h2>
                <p className="text-sm leading-relaxed text-[#252522]/80">{t.integrityBody}</p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <h2 className="display-md"><SplitReveal text={t.platformsTitle} /></h2>
            <ul className="border-t border-[#252522]/15">
              {OFFICIAL_REVIEW_PLATFORMS.map((platform, i) => (
                <Reveal as="li" key={platform.id} delay={i * 0.08} className="border-b border-[#252522]/15">
                  <a href={platform.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-6 py-8 md:py-10 transition-[padding] duration-500 hover:ps-4">
                    <div>
                      <p className="font-editorial text-3xl md:text-5xl transition-colors duration-500 group-hover:text-[#B66D4B]">{platform.name}</p>
                      <p className="text-sm text-[#252522]/65 mt-2">{platform.label[lang]}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#B66D4B] shrink-0">
                      <span className="hidden sm:inline">{t.openPlatform}</span>
                      <span className="grid place-items-center w-11 h-11 rounded-full border border-[#B66D4B]/40 transition-colors duration-500 group-hover:bg-[#B66D4B] group-hover:text-[#F8F5EF]">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal>
            <div className="p-8 border border-dashed border-[#252522]/25 rounded-sm space-y-3">
              <h2 className="font-editorial text-2xl">{t.ownerSlotTitle}</h2>
              <p className="text-sm text-[#252522]/75">{t.ownerSlotNote}</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="display-md"><SplitReveal text={t.formTitle} /></h2>
              <Reveal delay={0.1}><p className="text-sm text-[#252522]/75">{t.formSubtitle}</p></Reveal>
            </div>

            <div className="lg:col-span-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="rev-name" className="eyebrow !text-[#252522]/60">{t.formName} *</label>
                      <input id="rev-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="field" />
                    </div>
                    <div>
                      <label htmlFor="rev-date" className="eyebrow !text-[#252522]/60">{t.formStayDate}</label>
                      <input id="rev-date" type="text" value={stayDate} onChange={(e) => setStayDate(e.target.value)} className="field" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="rev-msg" className="eyebrow !text-[#252522]/60">{t.formMessage} *</label>
                    <textarea id="rev-msg" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="field resize-none" />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    {t.formSubmit}
                    <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-5 bg-[#424B37]/10 border border-[#424B37]/25 rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#424B37] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-[#252522]">{t.formSuccess}</p>
                  </div>
                  <a href={mailtoFeedback} className="btn btn-dark">
                    {PROPERTY_INFO.email}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
