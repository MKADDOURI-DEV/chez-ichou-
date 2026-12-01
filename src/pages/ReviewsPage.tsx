import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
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
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoFeedback = `mailto:${PROPERTY_INFO.email}?subject=${encodeURIComponent(
    `Guest Feedback – ${name}`
  )}&body=${encodeURIComponent(`Guest: ${name}\nStay Dates: ${stayDate}\n\n${message}`)}`;

  return (
    <div className="pt-20 md:pt-24 bg-[#F8F5EF]">
      <section className="py-14 md:py-20 border-b border-[#E9DDCC]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#B66D4B]">{t.kicker}</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#252522]">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#252522]/80 max-w-2xl">{t.subtitle}</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
          {/* Authenticity Policy */}
          <div className="p-6 sm:p-8 bg-[#E9DDCC]/40 border border-[#E9DDCC] rounded-sm flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#424B37] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
                {t.integrityTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#252522]/80">{t.integrityBody}</p>
            </div>
          </div>

          {/* Official External Platforms */}
          <div className="space-y-6">
            <h2 className="font-editorial text-3xl font-semibold text-[#252522]">
              {t.platformsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OFFICIAL_REVIEW_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-7 bg-white border border-[#E9DDCC] rounded-sm hover:border-[#B66D4B] transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#252522]">
                      {platform.name}
                    </h3>
                    <p className="text-sm text-[#252522]/75 mt-2">{platform.label[lang]}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B66D4B]">
                    <span>{t.openPlatform}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Owner-Editable Verified Quote Slot */}
          <div className="p-8 bg-white border border-[#E9DDCC] rounded-sm space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#252522]">
              {t.ownerSlotTitle}
            </h2>
            <p className="text-sm text-[#252522]/75">{t.ownerSlotNote}</p>
          </div>

          {/* Share Experience Form */}
          <div className="p-6 sm:p-8 bg-white border border-[#E9DDCC] rounded-sm space-y-6">
            <div>
              <h2 className="font-editorial text-3xl font-semibold text-[#252522]">
                {t.formTitle}
              </h2>
              <p className="text-sm text-[#252522]/75 mt-1">{t.formSubtitle}</p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rev-name" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                      {t.formName} *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3 bg-[#F8F5EF]/50 border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-date" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                      {t.formStayDate}
                    </label>
                    <input
                      id="rev-date"
                      type="text"
                      value={stayDate}
                      onChange={(e) => setStayDate(e.target.value)}
                      className="w-full h-11 px-3 bg-[#F8F5EF]/50 border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="rev-msg" className="block text-xs font-medium text-[#252522]/75 mb-1.5">
                    {t.formMessage} *
                  </label>
                  <textarea
                    id="rev-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 bg-[#F8F5EF]/50 border border-[#E9DDCC] rounded-sm text-sm focus:outline-none focus:border-[#B66D4B]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
                >
                  {t.formSubmit}
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-[#424B37]/10 border border-[#424B37]/25 rounded-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#424B37] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#252522]">{t.formSuccess}</p>
                </div>
                <a
                  href={mailtoFeedback}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#252522] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#B66D4B] transition-colors"
                >
                  <span>{PROPERTY_INFO.email}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
