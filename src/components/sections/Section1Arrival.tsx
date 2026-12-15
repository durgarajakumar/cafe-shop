import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { ArchitecturalFacade } from '../three/ArrivalFacadeScene';
import { useAurelleStore } from '../../store/useAurelleStore';

export function Section1Arrival({ onEnterComplete }: { onEnterComplete: () => void }) {
  const preloaderDone = useAurelleStore((s) => s.preloaderDone);
  const isEntering = useAurelleStore((s) => s.isEntering);
  const hasEntered = useAurelleStore((s) => s.hasEntered);
  const triggerEntrance = useAurelleStore((s) => s.triggerEntrance);

  useEffect(() => {
    if (hasEntered) {
      onEnterComplete();
    }
  }, [hasEntered, onEnterComplete]);

  return (
    <section
      id="arrival"
      className="relative flex min-h-screen w-full items-end justify-center overflow-hidden bg-[#120E0C]"
    >
      {/* 3D Golden-Hour Architectural Facade */}
      <div className="absolute inset-0 z-0">
        <LuxuryCanvas
          camera={{ position: [0, 1.85, 8.6], fov: 40 }}
          bloomIntensity={0.45}
          alwaysActive
          fallbackTitle="AURELLE — Architectural Arrival"
          fallbackSubtitle="Step into an unhurried sanctuary of limestone, walnut, and golden-hour espresso."
        >
          <ArchitecturalFacade mode="golden" />
        </LuxuryCanvas>
      </div>

      {/* Subtle Cinematic Gradient Scrim */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/25 to-[#120E0C]/45" />

      {/* Foreground Editorial Arrival Content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={
          preloaderDone
            ? isEntering
              ? { opacity: 0, scale: 0.97, y: -12 }
              : { opacity: 1, y: 0 }
            : { opacity: 0, y: 24 }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-16 pt-32 text-center sm:pb-20"
      >
        <span className="micro-label mb-4 inline-flex items-center gap-3 text-[#C6A46C]">
          <span className="h-[1px] w-7 bg-[#C6A46C]/60" />
          Bandra West Sanctuary • Est. 2026
          <span className="h-[1px] w-7 bg-[#C6A46C]/60" />
        </span>

        <h1 className="font-editorial text-5xl font-light tracking-[-0.02em] text-[#F6F1E9] sm:text-7xl md:text-[84px] md:leading-[0.98]">
          AURELLE
        </h1>

        <p className="mt-3 font-editorial text-xl italic tracking-wide text-[#E7DEC8]/90 sm:text-2xl">
          The Art of Slow Living
        </p>

        <p className="mt-4 max-w-lg text-xs leading-relaxed tracking-wide text-[#E7DEC8]/70 sm:text-sm">
          Single-origin estate roasting, Parisian haute-patisserie, and quiet architectural stillness
          bathed in golden-hour light.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={triggerEntrance}
            disabled={isEntering}
            data-cursor="EXPLORE"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#C6A46C] bg-[#120E0C]/65 px-8 py-4 text-xs font-medium uppercase tracking-[0.24em] text-[#F6F1E9] backdrop-blur-md transition-all duration-500 hover:bg-[#C6A46C] hover:text-[#120E0C] disabled:opacity-60"
          >
            <span>{isEntering ? 'Parting the Threshold...' : 'Enter the Experience'}</span>
            <ArrowDownRight className="h-4 w-4 text-[#C6A46C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#120E0C]" />
          </button>
        </div>

        <p className="mt-8 text-[10px] uppercase tracking-[0.26em] text-[#E7DEC8]/45">
          Scroll or Click to Cross the Threshold
        </p>
      </motion.div>
    </section>
  );
}
