import { Sun, Flame, Users, Check, ArrowRight } from 'lucide-react';
import { PRIVATE_SUITES } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';
import { LuxuryCanvas } from '../three/WebGLWrapper';
import { PrivateSuiteScene } from '../three/PrivateSuiteScene';

export function Section5Suites({ onReserveSuite }: { onReserveSuite: () => void }) {
  const activeSuiteId = useAurelleStore((s) => s.activeSuiteId);
  const setActiveSuiteId = useAurelleStore((s) => s.setActiveSuiteId);
  const suiteMood = useAurelleStore((s) => s.suiteMood);
  const toggleSuiteMood = useAurelleStore((s) => s.toggleSuiteMood);
  const setPreferredRoom = useAurelleStore((s) => s.setPreferredRoom);

  const currentSuite =
    PRIVATE_SUITES.find((s) => s.id === activeSuiteId) ?? PRIVATE_SUITES[0];

  const handleReserveClick = () => {
    setPreferredRoom(currentSuite.name);
    onReserveSuite();
  };

  return (
    <section
      id="suites"
      className="relative border-t border-[#C6A46C]/15 bg-[#120E0C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header + Room Switcher Tabs */}
        <div className="mb-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="micro-label text-[#C6A46C]">Section V — Private Dining Suites</p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
              Intimate <span className="italic text-[#C6A46C]">Salons</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRIVATE_SUITES.map((suite) => {
              const active = suite.id === activeSuiteId;
              return (
                <button
                  key={suite.id}
                  type="button"
                  onClick={() => setActiveSuiteId(suite.id)}
                  data-cursor="EXPLORE"
                  className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? 'border-[#C6A46C] bg-[#C6A46C] font-semibold text-[#120E0C]'
                      : 'border-[#C6A46C]/30 bg-[#1E1714] text-[#E7DEC8]/80 hover:border-[#C6A46C]'
                  }`}
                >
                  {suite.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Room Canvas + Details */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive 3D Suite Viewport */}
          <div
            data-cursor="DRAG 360°"
            className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-[#C6A46C]/25 bg-[#16110E] sm:h-[540px] lg:col-span-8"
          >
            <LuxuryCanvas
              camera={{ position: [0, 2.3, 5.2], fov: 44 }}
              bloomIntensity={suiteMood === 'candlelit' ? 0.55 : 0.35}
              fallbackTitle={currentSuite.name}
              fallbackSubtitle={currentSuite.description}
            >
              <PrivateSuiteScene />
            </LuxuryCanvas>

            {/* Top Controls: Capacity Badge & Lighting Mood Toggle */}
            <div className="absolute inset-x-5 top-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A46C]/35 bg-[#120E0C]/80 px-4 py-2 text-xs text-[#F6F1E9] backdrop-blur-md">
                <Users className="h-3.5 w-3.5 text-[#C6A46C]" />
                <span>{currentSuite.capacity}</span>
                <span className="text-[#E7DEC8]/40">•</span>
                <span className="text-[#E7DEC8]/75">{currentSuite.area}</span>
              </div>

              <button
                type="button"
                onClick={toggleSuiteMood}
                data-cursor="MOOD"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#C6A46C]/45 bg-[#120E0C]/85 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F6F1E9] backdrop-blur-md transition hover:border-[#C6A46C]"
              >
                {suiteMood === 'golden' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#C6A46C]" />
                    <span>Golden Hour</span>
                  </>
                ) : (
                  <>
                    <Flame className="h-3.5 w-3.5 text-[#ffb257]" />
                    <span>Candlelit Evening</span>
                  </>
                )}
              </button>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-[#E7DEC8]/15 bg-[#120E0C]/75 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#E7DEC8]/70 backdrop-blur-md">
              Drag to Inspect Suite Architecture
            </div>
          </div>

          {/* Right: Suite Specification & Reserve CTA */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#C6A46C]/20 bg-[#1E1714]/80 p-7 lg:col-span-4">
            <div>
              <p className="micro-label text-[10px] text-[#C6A46C]">
                {currentSuite.minimumSpend}
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#F6F1E9]">
                {currentSuite.name}
              </h3>
              <p className="mt-1 font-editorial text-lg italic text-[#C6A46C]">
                {currentSuite.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#E7DEC8]/80">
                {currentSuite.description}
              </p>

              <div className="hairline-gold my-6" />

              <p className="micro-label mb-3 text-[10px] text-[#E7DEC8]/60">
                Included Hospitality
              </p>
              <ul className="space-y-2.5">
                {currentSuite.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#E7DEC8]/85"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A46C]" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={handleReserveClick}
              data-cursor="RESERVE"
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C6A46C] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#120E0C] transition hover:bg-[#d8b882]"
            >
              <span>Reserve This Suite</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
