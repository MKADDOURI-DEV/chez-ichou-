import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PROPERTY_INFO } from '../data/hotelData';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigate,
  onLanguageChange,
  onOpenBooking,
}) => {
  const t = TRANSLATIONS[lang];

  const links: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: t.nav.home },
    { route: 'about', label: t.nav.about },
    { route: 'rooms', label: t.nav.rooms },
    { route: 'restaurant', label: t.nav.restaurant },
    { route: 'experiences', label: t.nav.experiences },
    { route: 'gallery', label: t.nav.gallery },
    { route: 'reviews', label: t.nav.reviews },
    { route: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#252522] text-[#F8F5EF] border-t border-[#424B37]/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#F8F5EF]/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#F8F5EF]">
              Chez Ichou
            </h2>
            <p className="text-sm leading-relaxed text-[#E9DDCC]/85 max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-[#E9DDCC]/80">
              {(['fr', 'en', 'ar'] as Language[]).map((code, i) => (
                <React.Fragment key={code}>
                  {i > 0 && <span aria-hidden="true" className="opacity-30">·</span>}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`py-1 uppercase transition-colors ${
                      lang === code
                        ? 'text-[#B66D4B] font-semibold underline underline-offset-4'
                        : 'hover:text-[#F8F5EF]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E9DDCC]/70">
              {t.footer.exploreTitle}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm">
              {links.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="link-underline text-[#F8F5EF]/80 hover:text-[#F8F5EF] transition-colors text-start"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E9DDCC]/70">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#F8F5EF]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B66D4B] mt-0.5 shrink-0" />
                <span>{PROPERTY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B66D4B] shrink-0" />
                <a
                  href={PROPERTY_INFO.phoneHref}
                  dir="ltr"
                  className="link-underline tabular-nums"
                >
                  {PROPERTY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B66D4B] shrink-0" />
                <a
                  href={`mailto:${PROPERTY_INFO.email}`}
                  className="link-underline"
                >
                  {PROPERTY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Direct Booking Column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E9DDCC]/70">
              {t.footer.stayTitle}
            </h3>
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn btn-primary w-full justify-center !px-4 whitespace-nowrap"
            >
              {t.footer.bookDirect}
              <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={PROPERTY_INFO.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-1.5 text-xs text-[#E9DDCC]/75 hover:text-[#F8F5EF] transition-colors"
            >
              <span>www.chezichou.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <p aria-hidden="true" className="font-editorial select-none text-center text-[clamp(4rem,19vw,17rem)] leading-[0.85] tracking-tight text-[#F8F5EF]/[0.06] pt-10 -mb-2 whitespace-nowrap">Chez Ichou</p>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9DDCC]/65">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.officialLink}</p>
        </div>
      </div>
    </footer>
  );
};
