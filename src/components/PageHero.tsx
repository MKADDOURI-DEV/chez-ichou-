import React, { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SmartImage } from './SmartImage';
import { EASE, SplitReveal } from './motion/primitives';
import { Language } from '../types';

interface PageHeroProps {
  lang: Language;
  mediaId: string;
  kicker: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

/** Shared cinematic header for inner pages: parallax photo, large editorial title. */
export const PageHero: React.FC<PageHeroProps> = ({ lang, mediaId, kicker, title, subtitle, children }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[68svh] flex items-end overflow-hidden bg-[#252522] text-[#F8F5EF]">
      <motion.div className="absolute inset-x-0 -top-[6%] -bottom-[6%] will-change-transform" style={reduce ? undefined : { y }}>
        <SmartImage mediaId={mediaId} lang={lang} priority className="w-full h-full" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#252522]/90 via-[#252522]/35 to-[#252522]/55" />
      <motion.div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-36 pb-14 md:pb-20" style={reduce ? undefined : { opacity: fade }}>
        <div className="max-w-4xl space-y-6">
          <motion.p
            className="eyebrow !text-[#E9DDCC]"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {kicker}
          </motion.p>
          <h1 className="display-lg text-balance">
            <SplitReveal text={title} immediate delay={0.1} />
          </h1>
          {subtitle && (
            <motion.p
              className="text-base sm:text-lg leading-relaxed text-[#F8F5EF]/85 max-w-2xl"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.65 }}
            >
              {children}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
