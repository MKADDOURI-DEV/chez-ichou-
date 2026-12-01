import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';

interface NavbarProps {
  lang: Language;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentRoute,
  onNavigate,
  onLanguageChange,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparentHero = currentRoute === 'home' && !scrolled && !mobileOpen;

  const desktopLinks: Array<{ route: PageRoute; label: string }> = [
    { route: 'about', label: t.about },
    { route: 'rooms', label: t.rooms },
    { route: 'restaurant', label: t.restaurant },
    { route: 'experiences', label: t.experiences },
    { route: 'gallery', label: t.gallery },
    { route: 'contact', label: t.contact },
  ];

  const mobileLinks: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: t.home },
    { route: 'about', label: t.about },
    { route: 'rooms', label: t.rooms },
    { route: 'restaurant', label: t.restaurant },
    { route: 'experiences', label: t.experiences },
    { route: 'gallery', label: t.gallery },
    { route: 'reviews', label: t.reviews },
    { route: 'contact', label: t.contact },
  ];

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          isTransparentHero
            ? 'bg-gradient-to-b from-[#252522]/65 to-transparent text-[#F8F5EF]'
            : 'bg-[#F8F5EF]/95 backdrop-blur-md text-[#252522] border-b border-[#E9DDCC]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-editorial text-2xl md:text-[28px] font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B] rounded-sm"
          >
            Chez Ichou
          </button>

          {/* Zone 2: Single-line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-[14px] font-medium"
          >
            {desktopLinks.map((item) => {
              const active =
                currentRoute === item.route ||
                (item.route === 'rooms' && currentRoute === 'room-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B] rounded-sm ${
                    active
                      ? isTransparentHero
                        ? 'text-[#F8F5EF] underline underline-offset-8 decoration-[#B66D4B] decoration-2'
                        : 'text-[#B66D4B] underline underline-offset-8 decoration-[#B66D4B] decoration-2'
                      : isTransparentHero
                        ? 'text-[#F8F5EF]/85 hover:text-[#F8F5EF]'
                        : 'text-[#252522]/80 hover:text-[#252522]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + 1 Primary Action */}
          <div className="flex items-center gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className={`hidden sm:flex items-center gap-1.5 text-xs font-medium ${
                isTransparentHero ? 'text-[#F8F5EF]/80' : 'text-[#252522]/70'
              }`}
            >
              {(['fr', 'en', 'ar'] as Language[]).map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`px-1 py-1 uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B] rounded-sm ${
                      lang === code
                        ? isTransparentHero
                          ? 'text-[#F8F5EF] font-semibold underline underline-offset-4'
                          : 'text-[#B66D4B] font-semibold underline underline-offset-4'
                        : 'hover:opacity-100 opacity-75'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs md:text-sm font-medium bg-[#B66D4B] text-[#F8F5EF] hover:bg-[#9E5B3C] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B] focus-visible:ring-offset-2"
            >
              {t.bookNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.close : t.menu}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66D4B] ${
                isTransparentHero
                  ? 'text-[#F8F5EF] hover:bg-white/10'
                  : 'text-[#252522] hover:bg-[#E9DDCC]/50'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#F8F5EF] text-[#252522] flex flex-col">
          <div className="px-5 h-16 flex items-center justify-between border-b border-[#E9DDCC]">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="font-editorial text-2xl font-semibold text-[#252522]"
            >
              Chez Ichou
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.close}
              className="w-11 h-11 inline-flex items-center justify-center text-[#252522]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2">
            {mobileLinks.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`text-start py-3 px-2 font-editorial text-2xl border-b border-[#E9DDCC]/60 transition-colors ${
                    active ? 'text-[#B66D4B] font-semibold' : 'text-[#252522]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-6 border-t border-[#E9DDCC] bg-[#E9DDCC]/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#252522]/70">FR / EN / AR</span>
              <div className="flex items-center gap-2">
                {(['fr', 'en', 'ar'] as Language[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`min-w-[44px] min-h-[40px] px-3 text-xs font-medium rounded-sm border transition-colors ${
                      lang === code
                        ? 'bg-[#252522] text-[#F8F5EF] border-[#252522]'
                        : 'bg-[#F8F5EF] text-[#252522] border-[#E9DDCC]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 px-6 bg-[#B66D4B] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#9E5B3C] transition-colors"
            >
              {t.bookNow}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
