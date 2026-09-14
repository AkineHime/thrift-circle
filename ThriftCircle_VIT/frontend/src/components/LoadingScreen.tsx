import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SHOWN_KEY = 'tc_loading_shown';

export const LoadingScreen = ({ onDone }: { onDone: () => void }) => {
  const [hiding, setHiding] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (sessionStorage.getItem(SHOWN_KEY)) {
      onDone();
      return;
    }
    sessionStorage.setItem(SHOWN_KEY, '1');

    const holdMs = reduceMotion ? 700 : 1650;
    const timer = setTimeout(() => setHiding(true), holdMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markFlicker = reduceMotion
    ? { opacity: 1, scale: 1 }
    : { opacity: [0, 1, 0.35, 1], scale: [0.8, 1.05, 1, 1] };

  const wordReveal = reduceMotion
    ? { opacity: 1, filter: 'blur(0px)', letterSpacing: '0em' }
    : { opacity: 1, filter: 'blur(0px)', letterSpacing: '0em' };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d0318]"
      style={{ pointerEvents: hiding ? 'none' : 'auto' }}
      animate={hiding
        ? (reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: 'blur(10px)' })
        : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: reduceMotion ? 0.3 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => {
        if (hiding) onDone();
      }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="h-16 w-16 rounded-full border-2"
          style={{
            borderColor: '#aef01f',
            boxShadow: '0 0 40px 8px rgba(174,240,31,0.45), 0 0 80px 20px rgba(127,34,230,0.35)',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={markFlicker}
          transition={{ duration: reduceMotion ? 0.4 : 0.9, times: reduceMotion ? undefined : [0, 0.35, 0.55, 1], ease: 'easeOut' }}
        />
        <motion.span
          className="text-2xl font-bold tracking-tight"
          style={{
            color: '#f4ffdb',
            textShadow: '0 0 24px rgba(174,240,31,0.6), 0 0 48px rgba(127,34,230,0.5)',
          }}
          initial={{ opacity: 0, filter: 'blur(12px)', letterSpacing: '0.3em' }}
          animate={wordReveal}
          transition={{ duration: reduceMotion ? 0.4 : 0.9, delay: reduceMotion ? 0.1 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          Thrift Circle
        </motion.span>
      </div>
    </motion.div>
  );
};
