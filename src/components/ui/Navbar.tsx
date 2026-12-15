import { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAurelleStore } from '../../store/useAurelleStore';
import { AudioEqualizerToggle } from './AmbientAudio';

const NAV_LINKS = [
  { label: 'Sanctuary', href: '#sanctuary' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Seating', href: '#seating' },
  { label: 'Private Suites', href: '#suites' },
  { label: 'La Carte', href: '#menu' },
  { label: 'Reserve', href: '#concierge' },
];

export function Navbar({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cart = useAurelleStore((s) => s.cart);
  const setCartOpen = useAurelleStore((s) => s.setCartOpen);
  const hasEntered = useAurelleStore((s) => s.hasEntered);

  const itemCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled || hasEntered
            ? 'border-b border-[#C6A46C]/15 bg-[#120E0C]/80 py-3.5 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#120E0C]/75 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('#arrival')}
            data-cursor="EXPLORE"
            className="flex flex-col items-start text-left"
          >
            <span className="font-editorial text-2xl tracking-[0.22em] text-[#F6F1E9] sm:text-[26px]">
              AURELLE
            </span>
            <span className="text-[9px] uppercase tracking-[0.32em] text-[#C6A46C]/85">
              Slow Living Sanctuary
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                data-cursor="EXPLORE"
                className="micro-label text-[10.5px] text-[#E7DEC8]/80 transition-colors duration-300 hover:text-[#C6A46C]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <AudioEqualizerToggle />

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              data-cursor="TASTE"
              aria-label="Open Tasting Bag"
              className="relative flex items-center gap-2 rounded-full border border-[#C6A46C]/35 bg-[#1E1714]/80 px-4 py-2 text-[#F6F1E9] backdrop-blur-md transition-all duration-300 hover:border-[#C6A46C] hover:bg-[#C6A46C]/15"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#C6A46C]" />
              <span className="micro-label hidden text-[10px] sm:inline">Bag</span>
              {itemCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C6A46C] px-1 text-[10px] font-semibold text-[#120E0C]">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A46C]/30 bg-[#1E1714]/80 text-[#F6F1E9] lg:hidden"
            >
              <Menu className="h-4 w-4 text-[#C6A46C]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#120E0C]/98 p-8 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-editorial text-2xl tracking-[0.22em] text-[#F6F1E9]">
                AURELLE
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A46C]/35 text-[#F6F1E9]"
              >
                <X className="h-4 w-4 text-[#C6A46C]" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleLinkClick(link.href)}
                  className="flex items-baseline gap-4 border-b border-[#E7DEC8]/10 pb-3 text-left"
                >
                  <span className="text-xs font-mono text-[#C6A46C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-editorial text-3xl text-[#F6F1E9]">{link.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#C6A46C]/20 pt-5 text-xs text-[#E7DEC8]/60">
              <span>Bandra West • Mumbai</span>
              <span className="italic font-editorial text-sm text-[#C6A46C]">
                The Art of Slow Living
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
