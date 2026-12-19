import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, PageRoute } from '../types';
import { EASE } from './motion/primitives';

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
  const reduce = useReducedMotion();
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll + Escape to close while the mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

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
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,color,box-shadow,border-color] duration-500 border-b ${
          isTransparentHero
            ? 'bg-gradient-to-b from-[#252522]/60 to-transparent text-[#F8F5EF] border-transparent'
            : 'bg-[#F8F5EF]/92 backdrop-blur-md text-[#252522] border-[#E9DDCC] shadow-[0_1px_30px_-18px_rgba(37,37,34,.5)]'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 sm:gap-8 transition-[height] duration-500 ${
            isTransparentHero ? 'h-20 md:h-24' : 'h-16 md:h-[72px]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center gap-3 font-editorial text-2xl md:text-[30px] font-semibold tracking-tight whitespace-nowrap shrink-0 rounded-sm"
          >
            <img src="/logo-192.png" alt="" aria-hidden="true" width={40} height={40} className="w-9 h-9 md:w-10 md:h-10 rounded-sm" />
            Chez Ichou
          </button>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide">
            {desktopLinks.map((item) => {
              const active =
                currentRoute === item.route || (item.route === 'rooms' && currentRoute === 'room-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 rounded-sm transition-colors duration-300 group ${
                    active ? '' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-current origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 group-hover:origin-left"
                  />
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[#B66D4B]"
                      transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="hidden sm:flex items-center gap-1 text-xs font-medium"
            >
              {(['fr', 'en', 'ar'] as Language[]).map((code, idx) => (
                <React.Fragment key={code}>
                  {idx > 0 && <span aria-hidden="true" className="opacity-30">/</span>}
                  <button
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={lang === code}
                    className={`relative px-1.5 py-1 uppercase tracking-wider transition-opacity rounded-sm ${
                      lang === code ? 'opacity-100 font-semibold' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    {code}
                    {lang === code && (
                      <motion.span
                        layoutId="lang-active"
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-0.5 h-px bg-[#B66D4B]"
                        transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                      />
                    )}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <div className="hidden sm:block">
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn btn-primary !py-3 !px-6 !text-[11px]"
              >
                {t.bookNow}
                <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.close : t.menu}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors hover:bg-current/10 active:scale-90"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.menu}
            className="fixed inset-0 z-50 lg:hidden bg-[#252522] text-[#F8F5EF] flex flex-col"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduce ? 0.1 : 0.8, ease: EASE }}
          >
            <div className="px-5 h-16 flex items-center justify-between">
              <span className="font-editorial text-2xl font-semibold">Chez Ichou</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.close}
                className="w-11 h-11 inline-flex items-center justify-center rounded-full active:scale-90 transition-transform hover:bg-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <motion.nav
              className="flex-1 overflow-y-auto px-6 py-6 flex flex-col"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
            >
              {mobileLinks.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <div key={item.route} className="overflow-hidden border-b border-white/10">
                    <motion.button
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      aria-current={active ? 'page' : undefined}
                      variants={{ hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.8, ease: EASE } } }}
                      className={`w-full text-start py-3.5 font-editorial text-[2rem] leading-tight transition-colors ${
                        active ? 'text-[#B66D4B]' : 'text-[#F8F5EF] active:text-[#B66D4B]'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  </div>
                );
              })}
            </motion.nav>

            <div className="p-6 border-t border-white/10 space-y-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center justify-between">
                <span className="eyebrow !text-[#E9DDCC]">FR / EN / AR</span>
                <div className="flex items-center gap-2">
                  {(['fr', 'en', 'ar'] as Language[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onLanguageChange(code)}
                      aria-pressed={lang === code}
                      className={`min-w-[44px] min-h-[44px] px-3 text-xs font-medium rounded-full border transition-colors active:scale-95 ${
                        lang === code
                          ? 'bg-[#F8F5EF] text-[#252522] border-[#F8F5EF]'
                          : 'border-white/30 text-[#F8F5EF]'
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
                className="btn btn-primary w-full justify-center"
              >
                {t.bookNow}
                <ArrowRight className="btn-arrow w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
