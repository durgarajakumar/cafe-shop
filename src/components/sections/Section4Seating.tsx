import { ArrowUpRight } from 'lucide-react';
import { SEATING_ZONES } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { SeatingSalonScene } from '../three/SeatingSalonScene';

export function Section4Seating({ onPreferSeating }: { onPreferSeating: () => void }) {
  const activeSeatingId = useAurelleStore((s) => s.activeSeatingId);
  const setActiveSeatingId = useAurelleStore((s) => s.setActiveSeatingId);
  const setPreferredSeating = useAurelleStore((s) => s.setPreferredSeating);

  const activeZone =
    SEATING_ZONES.find((z) => z.id === activeSeatingId) ?? SEATING_ZONES[0];

  const handlePrefer = () => {
    setPreferredSeating(activeZone.name);
    onPreferSeating();
  };

  return (
    <section
      id="seating"
      className="relative border-t border-[#C6A46C]/15 bg-[#1E1714] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="micro-label text-[#C6A46C]">Section IV — Architectural Comfort</p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
              The Seating <span className="italic text-[#C6A46C]">Salon</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E7DEC8]/75">
            Five curated spatial zones sculpted from Italian bouclé, honed travertine, and
            hand-rubbed walnut. Select or hover any tier to glide across the room.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Seating List */}
          <div className="space-y-3 lg:col-span-5">
            {SEATING_ZONES.map((zone, idx) => {
              const isActive = zone.id === activeSeatingId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onMouseEnter={() => setActiveSeatingId(zone.id)}
                  onClick={() => setActiveSeatingId(zone.id)}
                  data-cursor="EXPLORE"
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#C6A46C] bg-[#120E0C]/90 shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
                      : 'border-[#E7DEC8]/10 bg-[#120E0C]/45 hover:border-[#C6A46C]/45'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C6A46C]">
                      0{idx + 1} • {zone.capacity}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition ${
                        isActive ? 'bg-[#C6A46C]' : 'bg-[#E7DEC8]/20'
                      }`}
                    />
                  </div>
                  <h3 className="mt-1.5 font-editorial text-2xl text-[#F6F1E9]">
                    {zone.name}
                  </h3>
                  <p className="mt-1 text-xs tracking-wide text-[#C6A46C]/85">
                    {zone.materials}
                  </p>
                  {isActive && (
                    <p className="mt-3 text-xs leading-relaxed text-[#E7DEC8]/75">
                      {zone.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* 3D Architectural Room Camera Glide */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#C6A46C]/25 bg-[#120E0C] sm:h-[510px]">
              <LuxuryCanvas
                camera={{ position: [-3.4, 2.1, 4.2], fov: 42 }}
                bloomIntensity={0.35}
                fallbackTitle={activeZone.name}
                fallbackSubtitle={`${activeZone.materials} — ${activeZone.ambiance}`}
              >
                <SeatingSalonScene />
              </LuxuryCanvas>

              {/* Active Overlay Spec Card */}
              <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-4 rounded-2xl border border-[#C6A46C]/30 bg-[#120E0C]/85 p-5 backdrop-blur-xl sm:flex-row sm:items-center">
                <div>
                  <p className="micro-label text-[9.5px] text-[#C6A46C]">
                    Ambiance • {activeZone.capacity}
                  </p>
                  <p className="mt-1 text-sm text-[#F6F1E9]">{activeZone.ambiance}</p>
                </div>

                <button
                  type="button"
                  onClick={handlePrefer}
                  data-cursor="RESERVE"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C6A46C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#120E0C] transition hover:bg-[#d8b882]"
                >
                  Prefer This Seating
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
