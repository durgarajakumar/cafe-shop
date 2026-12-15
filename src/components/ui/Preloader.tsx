import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAurelleStore } from '../../store/useAurelleStore';

export function Preloader() {
  const preloaderDone = useAurelleStore((s) => s.preloaderDone);
  const setPreloaderDone = useAurelleStore((s) => s.setPreloaderDone);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 11 + 6;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setPreloaderDone(true);
        }, 500);
      } else {
        setProgress(Math.floor(current));
      }
    }, 95);

    return () => clearInterval(interval);
  }, [setPreloaderDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          key="aurelle-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#120E0C] px-6 text-[#F6F1E9]"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Champagne Gold AURELLE Monogram Trace */}
            <svg
              width="124"
              height="124"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-8"
            >
              {/* Architectural Arch Frame */}
              <motion.path
                d="M20 104V54C20 31.9086 37.9086 14 60 14C82.0914 14 100 31.9086 100 54V104"
                stroke="#C6A46C"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeDasharray="240"
                initial={{ strokeDashoffset: 240, opacity: 0.3 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Inner A Monogram */}
              <motion.path
                d="M38 92L60 32L82 92"
                stroke="#F6F1E9"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="160"
                initial={{ strokeDashoffset: 160 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Delicate Crossbar & Sun Disc */}
              <motion.path
                d="M45 73H75"
                stroke="#C6A46C"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeDasharray="40"
                initial={{ strokeDashoffset: 40 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
              />
              <motion.circle
                cx="60"
                cy="25"
                r="2.5"
                fill="#C6A46C"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-editorial text-3xl tracking-[0.28em] text-[#F6F1E9] sm:text-4xl"
            >
              AURELLE
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-2 font-editorial text-sm italic tracking-[0.18em] text-[#C6A46C]"
            >
              The Art of Slow Living
            </motion.p>

            {/* Progress Bar & Counter */}
            <div className="mt-10 flex w-56 flex-col items-center gap-3">
              <div className="h-[1px] w-full overflow-hidden bg-[#E7DEC8]/15">
                <div
                  className="h-full bg-[#C6A46C] transition-all duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-full items-center justify-between text-[10px] tracking-[0.24em] text-[#E7DEC8]/60 uppercase">
                <span>Preparing Sanctuary</span>
                <span className="font-mono text-[#C6A46C]">{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
