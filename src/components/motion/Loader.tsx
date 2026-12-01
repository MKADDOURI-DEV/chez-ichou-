import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EASE } from './primitives';

const KEY = 'ichou-loaded';

export function alreadyLoaded(): boolean {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Branded intro shown once per session. Locks scroll while visible. */
export function Loader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !alreadyLoaded());

  useEffect(() => {
    if (!visible) return;
    document.documentElement.style.overflow = 'hidden';
    const t = window.setTimeout(() => setVisible(false), reduce ? 400 : 2100);
    return () => {
      window.clearTimeout(t);
      document.documentElement.style.overflow = '';
    };
  }, [visible, reduce]);

  useEffect(() => {
    if (!visible) {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* storage unavailable: loader simply shows again next visit */
      }
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Chez Ichou"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#252522] text-[#F8F5EF]"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1, ease: EASE }}
        >
          <motion.img
            src="/logo-192.png"
            alt=""
            aria-hidden="true"
            width={96}
            height={96}
            className="w-24 h-24 rounded-sm mb-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)]"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <div className="overflow-hidden">
            <motion.p
              className="font-editorial text-5xl md:text-7xl tracking-tight"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
            >
              Chez Ichou
            </motion.p>
          </div>
          <motion.p
            className="eyebrow mt-5 !text-[#E9DDCC]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Vallée du Dadès
          </motion.p>
          <div className="mt-10 h-px w-40 overflow-hidden bg-white/15">
            <motion.div
              className="h-full origin-left bg-[#B66D4B]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0.3 : 1.7, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
