import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Sparkles } from 'lucide-react';
import { ATELIER_CREATIONS } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { CulinaryAtelierScene } from '../three/CulinaryAtelierScene';

export function Section3Atelier() {
  const activeIndex = useAurelleStore((s) => s.activeAtelierIndex);
  const setActiveIndex = useAurelleStore((s) => s.setActiveAtelierIndex);
  const addToCart = useAurelleStore((s) => s.addToCart);
  const setCartOpen = useAurelleStore((s) => s.setCartOpen);
  const [justAdded, setJustAdded] = useState(false);

  const current = ATELIER_CREATIONS[activeIndex] ?? ATELIER_CREATIONS[0];

  const handleAdd = () => {
    addToCart(current);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <section
      id="atelier"
      className="relative overflow-hidden border-t border-[#C6A46C]/15 bg-[#120E0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="micro-label text-[#C6A46C]">Section III — Tactile Tasting</p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
              The Culinary <span className="italic text-[#C6A46C]">Atelier</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E7DEC8]/70">
            Seven signature creations sculpted in real time. Rotate the pedestal to inspect
            crema shimmer, steam wisps, and hand-tempered patisserie geometry.
          </p>
        </div>

        {/* Main 3D Stage + Selector */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive 3D Pedestal */}
          <div
            data-cursor="DRAG 360°"
            className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-[#C6A46C]/25 bg-[#18120F] shadow-2xl sm:h-[540px] lg:col-span-7"
          >
            <LuxuryCanvas
              camera={{ position: [0, 1.45, 3.2], fov: 36 }}
              bloomIntensity={0.38}
              fallbackTitle={current.name}
              fallbackSubtitle={current.description}
            >
              <CulinaryAtelierScene />
            </LuxuryCanvas>

            {/* Floating Top Badge */}
            <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-[#C6A46C]/30 bg-[#120E0C]/75 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#C6A46C]" />
              <span className="micro-label text-[10px] text-[#E7DEC8]">
                {current.isHot ? 'Served Warm • Live Steam' : 'Chilled / Tempered Atelier'}
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-5 right-5 rounded-full border border-[#E7DEC8]/15 bg-[#120E0C]/70 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#E7DEC8]/70 backdrop-blur-md">
              Drag to Orbit 360°
            </div>
          </div>

          {/* Right: Editorial Details & Creation Switcher */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-[#C6A46C]/20 bg-[#1E1714]/75 p-7 backdrop-blur-md"
              >
                <div className="flex items-center justify-between">
                  <span className="micro-label text-[10px] text-[#C6A46C]">
                    {current.category}
                  </span>
                  <span className="font-editorial text-2xl text-[#C6A46C]">
                    ₹{current.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-3xl font-normal text-[#F6F1E9] sm:text-4xl">
                  {current.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#E7DEC8]/80">
                  {current.description}
                </p>

                <div className="mt-5 border-t border-[#E7DEC8]/10 pt-4">
                  <p className="micro-label text-[9.5px] text-[#E7DEC8]/50">Tasting Notes</p>
                  <p className="mt-1 font-editorial text-lg italic text-[#E7DEC8]">
                    {current.tastingNotes}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleAdd}
                    data-cursor="TASTE"
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#C6A46C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#120E0C] transition hover:bg-[#d8b882]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" /> Added to Bag
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to Tasting Bag
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="rounded-full border border-[#C6A46C]/40 px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-[#E7DEC8] transition hover:border-[#C6A46C] hover:text-[#C6A46C]"
                  >
                    View Bag
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 7 Creations Selector List */}
            <div className="space-y-2">
              <p className="micro-label mb-3 text-[10px] text-[#E7DEC8]/55">
                Select Creation ({activeIndex + 1} / {ATELIER_CREATIONS.length})
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {ATELIER_CREATIONS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      data-cursor="TASTE"
                      className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#C6A46C] bg-[#C6A46C]/15 text-[#F6F1E9]'
                          : 'border-[#E7DEC8]/10 bg-[#1E1714]/40 text-[#E7DEC8]/70 hover:border-[#C6A46C]/40 hover:text-[#F6F1E9]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-[#C6A46C]">
                          0{idx + 1}
                        </span>
                        <span className="font-editorial text-lg leading-none">{item.name}</span>
                      </span>
                      <span className="text-xs font-medium text-[#C6A46C]">₹{item.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
