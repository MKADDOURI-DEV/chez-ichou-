import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { PROPERTY_INFO } from '../data/hotelData';
import { Language } from '../types';

const LABELS: Record<Language, { top: string; wa: string }> = {
  fr: { top: 'Retour en haut', wa: 'Écrire sur WhatsApp' },
  en: { top: 'Back to top', wa: 'Chat on WhatsApp' },
  ar: { top: 'العودة إلى الأعلى', wa: 'تواصل عبر واتساب' },
};

/** Back-to-top (after 700px of scroll) and a real WhatsApp shortcut. */
export const FloatingActions: React.FC<{ lang: Language }> = ({ lang }) => {
  const [showTop, setShowTop] = useState(false);
  const reduce = useReducedMotion();
  const l = LABELS[lang];

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed z-40 bottom-5 end-5 flex flex-col items-center gap-3 pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label={l.top}
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? ('instant' as ScrollBehavior) : 'smooth' })}
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            whileTap={{ scale: 0.88 }}
            className="grid place-items-center w-12 h-12 rounded-full bg-[#F8F5EF] text-[#252522] border border-[#252522]/15 shadow-lg transition-colors hover:bg-[#252522] hover:text-[#F8F5EF]"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={PROPERTY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={l.wa}
        className="relative grid place-items-center w-14 h-14 rounded-full bg-[#424B37] text-[#F8F5EF] shadow-lg transition-transform duration-300 hover:scale-110 active:scale-90"
      >
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#424B37]/50 animate-ping motion-reduce:hidden [animation-duration:2.8s]" />
        <MessageCircle className="relative w-6 h-6" />
      </a>
    </div>
  );
};
