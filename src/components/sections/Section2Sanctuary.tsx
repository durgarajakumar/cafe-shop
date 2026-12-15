import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { SanctuaryTourScene } from '../three/SanctuaryTourScene';
import { SANCTUARY_VIGNETTES } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';

gsap.registerPlugin(ScrollTrigger);

export function Section2Sanctuary() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const setSanctuaryProgress = useAurelleStore((s) => s.setSanctuaryProgress);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        setSanctuaryProgress(p);
        setProgressPct(Math.round(p * 100));

        const idx = SANCTUARY_VIGNETTES.findIndex(
          (v) => p >= v.progressRange[0] && p <= v.progressRange[1]
        );
        if (idx !== -1) setActiveIdx(idx);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [setSanctuaryProgress]);

  const currentVignette = SANCTUARY_VIGNETTES[activeIdx] ?? SANCTUARY_VIGNETTES[0];

  return (
    <section
      id="sanctuary"
      ref={sectionRef}
      className="relative h-[320vh] w-full bg-[#120E0C]"
    >
      {/* Sticky Full-Viewport 3D Interior Tour */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LuxuryCanvas
            camera={{ position: [-4.2, 1.85, 5.2], fov: 44 }}
            bloomIntensity={0.42}
            fallbackTitle="The Sanctuary Interior Tour"
            fallbackSubtitle="A continuous architectural walk across our Espresso Bar, Velvet Salon, Sunlit Conservatory, and Patisserie Counter."
          >
            <SanctuaryTourScene />
          </LuxuryCanvas>
        </div>

        {/* Edge Vignette Gradient */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#120E0C]/85 via-[#120E0C]/20 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#120E0C] to-transparent" />

        {/* Floating Editorial Storytelling Vignette */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 py-24 sm:px-10">
          <div className="flex items-center justify-between pt-4">
            <div>
              <p className="micro-label text-[#C6A46C]">Section II — Architectural Tour</p>
              <h2 className="mt-1 font-editorial text-2xl text-[#F6F1E9]/90 sm:text-3xl">
                The Sanctuary
              </h2>
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <span className="font-mono text-xs text-[#C6A46C]">
                {String(progressPct).padStart(2, '0')}%
              </span>
              <div className="h-[1px] w-24 bg-[#E7DEC8]/20">
                <div
                  className="h-full bg-[#C6A46C] transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Active Moment Copy */}
            <div className="max-w-lg lg:col-span-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-mono text-xs text-[#C6A46C]">
                  {currentVignette.number} / 04
                </span>
                <span className="h-[1px] w-8 bg-[#C6A46C]/50" />
                <span className="micro-label text-[10px] text-[#E7DEC8]/75">
                  {currentVignette.subtitle}
                </span>
              </div>

              <h3 className="font-editorial text-4xl font-light text-[#F6F1E9] transition-all duration-500 sm:text-6xl">
                {currentVignette.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#E7DEC8]/80 sm:text-base">
                {currentVignette.description}
              </p>
            </div>

            {/* 4 Vignette Step Pills */}
            <div className="flex flex-wrap gap-2 lg:col-span-6 lg:justify-end">
              {SANCTUARY_VIGNETTES.map((v, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={v.id}
                    className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? 'border-[#C6A46C] bg-[#C6A46C]/20 text-[#F6F1E9]'
                        : 'border-[#E7DEC8]/15 bg-[#120E0C]/55 text-[#E7DEC8]/55'
                    }`}
                  >
                    <span className="mr-2 font-mono text-[#C6A46C]">{v.number}</span>
                    {v.title}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
