import { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Compass, Car, Sparkles, MessageCircle } from 'lucide-react';
import { CONCIERGE_PHONE_DISPLAY, CONCIERGE_PHONE_RAW, buildWhatsAppUrl } from '../../data/aurelleData';

export function Section9SanctuaryLocation() {
  const [mapZoomed, setMapZoomed] = useState(false);

  return (
    <section
      id="location"
      className="relative border-t border-[#C6A46C]/15 bg-[#16110E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12">
          <p className="micro-label text-[#C6A46C]">Section IX — Location & Hours</p>
          <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
            Visit The <span className="italic text-[#C6A46C]">Sanctuary</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Curated Address, Hours & Etiquette */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#C6A46C]/20 bg-[#1E1714]/75 p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="micro-label text-[10px] text-[#C6A46C]">Flagship Address</p>
                  <p className="mt-1.5 font-editorial text-2xl text-[#F6F1E9]">
                    14 Pali Hill Courtyard
                  </p>
                  <p className="text-sm text-[#E7DEC8]/75">
                    Bandra West, Mumbai 400050 • Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="micro-label text-[10px] text-[#C6A46C]">Sanctuary Hours</p>
                  <p className="mt-1.5 text-sm text-[#F6F1E9]">
                    Monday – Thursday: 08:30 AM – 11:30 PM
                  </p>
                  <p className="text-sm text-[#E7DEC8]/75">
                    Friday – Sunday: 08:00 AM – 12:30 AM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Car className="mt-1 h-5 w-5 shrink-0 text-[#C6A46C]" />
                <div>
                  <p className="micro-label text-[10px] text-[#C6A46C]">Valet & Dress Code</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7DEC8]/75">
                    Complimentary courtyard valet arrival. Smart-casual elegance is kindly
                    encouraged for evening salon service.
                  </p>
                </div>
              </div>

              <div className="hairline-gold" />

              <div className="flex flex-col gap-3 text-sm text-[#E7DEC8]/85">
                <a
                  href={`tel:+${CONCIERGE_PHONE_RAW}`}
                  className="inline-flex items-center gap-3 transition hover:text-[#C6A46C]"
                >
                  <Phone className="h-4 w-4 text-[#C6A46C]" />
                  <span>{CONCIERGE_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello AURELLE Concierge, I would like to inquire about a reservation or tasting experience.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="WHATSAPP"
                  className="inline-flex items-center gap-3 text-[#C6A46C] transition hover:text-[#f0d199]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Direct WhatsApp Message ({CONCIERGE_PHONE_DISPLAY})</span>
                </a>
                <a
                  href="mailto:concierge@aurelle-sanctuary.in"
                  className="inline-flex items-center gap-3 transition hover:text-[#C6A46C]"
                >
                  <Mail className="h-4 w-4 text-[#C6A46C]" />
                  <span>concierge@aurelle-sanctuary.in</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2 text-xs uppercase tracking-[0.2em] text-[#C6A46C]">
              <a href="#arrival" className="hover:underline">
                Instagram
              </a>
              <span className="text-[#E7DEC8]/30">•</span>
              <a href="#arrival" className="hover:underline">
                Journal
              </a>
              <span className="text-[#E7DEC8]/30">•</span>
              <a href="#concierge" className="hover:underline">
                Private Events
              </a>
            </div>
          </div>

          {/* Right: Dark-Luxury Stylized Architectural Map */}
          <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-[#C6A46C]/25 bg-[#120E0C] lg:col-span-7">
            {/* Architectural Street Grid SVG */}
            <svg
              viewBox="0 0 800 500"
              className={`h-full w-full transition-transform duration-700 ${
                mapZoomed ? 'scale-125' : 'scale-100'
              }`}
            >
              <rect width="800" height="500" fill="#120E0C" />
              {/* Subtle topographic contours */}
              <g stroke="#2a201b" strokeWidth="1.2" fill="none">
                <path d="M-40 120 Q 220 90, 420 180 T 840 140" />
                <path d="M-40 260 Q 260 220, 480 300 T 840 270" />
                <path d="M-40 390 Q 280 350, 520 420 T 840 380" />
                <path d="M160 -20 L 210 520" />
                <path d="M390 -20 L 360 520" />
                <path d="M610 -20 L 650 520" />
              </g>
              {/* Pali Hill Highlight Avenue */}
              <path
                d="M90 380 C 240 310, 350 250, 420 245 C 520 238, 630 180, 740 130"
                stroke="#C6A46C"
                strokeOpacity="0.4"
                strokeWidth="3"
                fill="none"
              />
              {/* Landmarks */}
              <text
                x="195"
                y="145"
                fill="#E7DEC8"
                fillOpacity="0.35"
                fontSize="11"
                letterSpacing="3"
              >
                PALI HILL PROMENADE
              </text>
              <text
                x="510"
                y="340"
                fill="#E7DEC8"
                fillOpacity="0.35"
                fontSize="11"
                letterSpacing="3"
              >
                CARTER ROAD SEAFRONT
              </text>
            </svg>

            {/* Custom Champagne-Gold Location Pin */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex flex-col items-center">
                <span className="absolute -inset-6 animate-ping rounded-full bg-[#C6A46C]/20" />
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A46C] bg-[#120E0C]/90 shadow-[0_0_30px_rgba(198,164,108,0.45)]">
                  <Sparkles className="h-5 w-5 text-[#C6A46C]" />
                </div>
                <div className="mt-2 rounded-full border border-[#C6A46C]/45 bg-[#120E0C]/90 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F6F1E9] backdrop-blur-md">
                  AURELLE Sanctuary
                </div>
              </div>
            </div>

            {/* Interactive Map Controls */}
            <div className="absolute bottom-5 right-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMapZoomed((z) => !z)}
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A46C]/40 bg-[#120E0C]/85 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#E7DEC8] backdrop-blur-md transition hover:border-[#C6A46C] hover:text-[#C6A46C]"
              >
                <Compass className="h-3.5 w-3.5 text-[#C6A46C]" />
                {mapZoomed ? 'Overview' : 'Zoom Courtyard'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
