import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    numeral: 'I',
    title: 'Craft',
    subtitle: 'Single-Origin Precision',
    body: 'Small-lot beans roasted in small batches and paired with 72-hour fermented Isigny cultured-butter lamination. Nothing is hurried; every extraction is weighed to the tenth of a gram.',
  },
  {
    numeral: 'II',
    title: 'Stillness',
    subtitle: 'Architectural Calm',
    body: 'Inspired by monastic travertine courtyards and Parisian salons, fluted oak acoustic walls hush city noise so light, aroma, and unhurried conversation take center stage.',
  },
  {
    numeral: 'III',
    title: 'Hospitality',
    subtitle: 'Intimate Ritual',
    body: 'From tableside pour-over ceremonies to bespoke private suites, every gesture is choreographed with quiet warmth—never intrusive, always attentive.',
  },
];

export function Section7Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.philosophy-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.to('.philosophy-parallax-img', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={containerRef}
      className="relative overflow-hidden border-t border-[#C6A46C]/15 bg-[#F6F1E9] py-24 text-[#120E0C] sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Editorial Magazine Spread */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="philosophy-reveal micro-label text-[#4E5845]">
              Section VII — Our Philosophy
            </p>
            <h2 className="philosophy-reveal mt-3 font-editorial text-4xl font-light leading-[1.06] text-[#120E0C] sm:text-6xl">
              An antidote to the <span className="italic text-[#8f6d37]">hurried hour.</span>
            </h2>

            <p className="philosophy-reveal mt-6 text-base leading-relaxed text-[#1E1714]/80">
              Aurelle was conceived as an architectural pause—a sanctuary where morning sunlight
              moves slowly across honed travertine, single-origin coffee meets French
              haute-patisserie, and time is measured in conversation rather than minutes.
            </p>

            <p className="philosophy-reveal mt-4 text-sm leading-relaxed text-[#1E1714]/70">
              Drawing from the quiet grace of Aman sanctuaries and historic Parisian coffee
              houses, every surface—from warm walnut fins to brushed champagne brass—ages with
              patina and presence.
            </p>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative h-[420px] overflow-hidden rounded-3xl border border-[#120E0C]/10 bg-[#E7DEC8] sm:h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1100&q=80"
                alt="Slow-poured espresso craft at Aurelle"
                loading="lazy"
                className="philosophy-parallax-img h-[115%] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#F6F1E9]">
                <p className="micro-label text-[10px] text-[#E7DEC8]">Roastery & Patisserie</p>
                <p className="mt-1 font-editorial text-2xl italic">
                  “Luxury is the unhurried ritual of being fully present.”
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Pillar Manifesto */}
        <div className="mt-20 grid grid-cols-1 gap-8 border-t border-[#120E0C]/15 pt-14 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="philosophy-reveal">
              <div className="flex items-center gap-3">
                <span className="font-editorial text-2xl italic text-[#8f6d37]">
                  {pillar.numeral}.
                </span>
                <span className="micro-label text-[10px] text-[#4E5845]">
                  {pillar.subtitle}
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-3xl text-[#120E0C]">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1E1714]/75">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
