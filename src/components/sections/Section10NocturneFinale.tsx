import { ArrowUp } from 'lucide-react';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { ArchitecturalFacade } from '../three/ArrivalFacadeScene';

export function Section10NocturneFinale({
  onNavigate,
}: {
  onNavigate: (target: string) => void;
}) {
  return (
    <footer className="relative overflow-hidden border-t border-[#C6A46C]/20 bg-[#0B0807] text-[#F6F1E9]">
      {/* 3D Nocturne Facade Backdrop */}
      <div className="relative h-[420px] w-full sm:h-[480px]">
        <LuxuryCanvas
          camera={{ position: [0, 1.9, 8.8], fov: 40 }}
          bloomIntensity={0.55}
          fallbackTitle="AURELLE — Nocturne Finale"
          fallbackSubtitle="Warm amber sanctuary light spilling onto the evening courtyard."
        >
          <ArchitecturalFacade mode="night" />
        </LuxuryCanvas>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0807] via-[#0B0807]/35 to-[#16110E]/65" />

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end px-6 pb-12 text-center">
          <p className="micro-label text-[#C6A46C]">Section X — Nocturne Finale</p>
          <h2 className="mt-2 font-editorial text-3xl font-light text-[#F6F1E9] sm:text-5xl">
            Until the next <span className="italic text-[#C6A46C]">unhurried hour.</span>
          </h2>
        </div>
      </div>

      {/* Oversized Editorial Wordmark & Quick Navigation */}
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-8 border-b border-[#C6A46C]/15 pb-12 md:flex-row">
          <div>
            <p className="font-editorial text-6xl font-light tracking-[0.2em] text-[#F6F1E9] sm:text-8xl">
              AURELLE
            </p>
            <p className="mt-2 font-editorial text-lg italic text-[#C6A46C]">
              The Art of Slow Living
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('#arrival')}
            data-cursor="ASCEND"
            className="group inline-flex items-center gap-3 rounded-full border border-[#C6A46C]/50 bg-[#1E1714]/70 px-7 py-4 text-xs uppercase tracking-[0.22em] text-[#F6F1E9] transition duration-300 hover:bg-[#C6A46C] hover:text-[#120E0C]"
          >
            <span>Return to Arrival</span>
            <ArrowUp className="h-4 w-4 text-[#C6A46C] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#120E0C]" />
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#E7DEC8]/55 sm:flex-row">
          <div className="flex flex-wrap justify-center gap-6 uppercase tracking-[0.18em]">
            <button type="button" onClick={() => onNavigate('#sanctuary')} className="hover:text-[#C6A46C]">
              Sanctuary
            </button>
            <button type="button" onClick={() => onNavigate('#atelier')} className="hover:text-[#C6A46C]">
              Atelier
            </button>
            <button type="button" onClick={() => onNavigate('#suites')} className="hover:text-[#C6A46C]">
              Private Suites
            </button>
            <button type="button" onClick={() => onNavigate('#menu')} className="hover:text-[#C6A46C]">
              La Carte
            </button>
            <button type="button" onClick={() => onNavigate('#concierge')} className="hover:text-[#C6A46C]">
              Concierge
            </button>
          </div>
          <p>© {new Date().getFullYear()} AURELLE Hospitality Atelier • Crafted with Quiet Luxury</p>
        </div>
      </div>
    </footer>
  );
}
