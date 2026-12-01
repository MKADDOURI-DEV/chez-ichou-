import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EASE } from './primitives';

type Kind = 'success' | 'error' | 'info';
interface Item { id: number; message: string; kind: Kind }

const listeners = new Set<(t: Item) => void>();
let counter = 0;

/** Fire a toast from anywhere: toast('Message sent', 'success'). */
export function toast(message: string, kind: Kind = 'info') {
  const item = { id: ++counter, message, kind };
  listeners.forEach((l) => l(item));
}

export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const onToast = (t: Item) => {
      setItems((prev) => [...prev.slice(-2), t]);
      window.setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== t.id)), 5000);
    };
    listeners.add(onToast);
    return () => {
      listeners.delete(onToast);
    };
  }, []);

  const Icon = { success: CheckCircle2, error: XCircle, info: Info };
  const tone = { success: 'text-[#8FB07A]', error: 'text-[#E58C6E]', info: 'text-[#E9DDCC]' };

  return (
    <div className="fixed z-[80] bottom-5 inset-x-4 sm:inset-x-auto sm:end-6 sm:w-[380px] flex flex-col gap-3 pointer-events-none pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence>
        {items.map((t) => {
          const I = Icon[t.kind];
          return (
            <motion.div
              key={t.id}
              layout
              role={t.kind === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="pointer-events-auto flex items-start gap-3 rounded-sm bg-[#252522] text-[#F8F5EF] px-5 py-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]"
            >
              <I className={`w-5 h-5 mt-0.5 shrink-0 ${tone[t.kind]}`} aria-hidden="true" />
              <p className="text-sm leading-relaxed">{t.message}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
