import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react';
import { useAurelleStore } from '../../store/useAurelleStore';
import { CONCIERGE_PHONE_DISPLAY, buildWhatsAppUrl } from '../../data/aurelleData';

export function TastingBagDrawer() {
  const isCartOpen = useAurelleStore((s) => s.isCartOpen);
  const setCartOpen = useAurelleStore((s) => s.setCartOpen);
  const cart = useAurelleStore((s) => s.cart);
  const updateQuantity = useAurelleStore((s) => s.updateQuantity);
  const removeFromCart = useAurelleStore((s) => s.removeFromCart);
  const clearCart = useAurelleStore((s) => s.clearCart);

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderRef, setOrderRef] = useState('');
  const [lastOrderSummary, setLastOrderSummary] = useState('');

  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const formatOrderWhatsAppText = (ref?: string) => {
    const itemLines = cart.map(
      ({ item, quantity }) =>
        `• ${item.name} × ${quantity} — ₹${(item.price * quantity).toLocaleString('en-IN')}`
    );
    return [
      '☕ *AURELLE — Tasting Bag Order*',
      ref ? `Order Ref: ${ref}` : null,
      ...itemLines,
      `Subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
      `GST (5%): ₹${gst.toLocaleString('en-IN')}`,
      `*Total: ₹${total.toLocaleString('en-IN')}*`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCheckout = () => {
    const code = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
    setLastOrderSummary(formatOrderWhatsAppText(code));
    setOrderPlaced(true);
    clearCart();
  };

  const handleClose = () => {
    setCartOpen(false);
    setTimeout(() => setOrderPlaced(false), 350);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[130] bg-black/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 z-[140] flex h-full w-full max-w-md flex-col border-l border-[#C6A46C]/25 bg-[#120E0C] text-[#F6F1E9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C6A46C]/15 px-6 py-5">
              <div>
                <p className="micro-label text-[10px] text-[#C6A46C]">Culinary Selection</p>
                <h2 className="font-editorial text-2xl text-[#F6F1E9]">Your Tasting Bag</h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close tasting bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A46C]/30 text-[#E7DEC8] transition hover:border-[#C6A46C] hover:text-[#C6A46C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderPlaced ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A46C]/40 bg-[#C6A46C]/10">
                    <CheckCircle2 className="h-8 w-8 text-[#C6A46C]" />
                  </div>
                  <p className="micro-label text-[#C6A46C]">Atelier Order Logged</p>
                  <h3 className="mt-2 font-editorial text-3xl text-[#F6F1E9]">
                    Merci, Preparing With Care
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E7DEC8]/75">
                    Your curated tasting selection has been queued under reference{' '}
                    <span className="font-mono text-[#C6A46C]">{orderRef}</span>.
                  </p>
                  <div className="mt-6 rounded-xl border border-[#C6A46C]/30 bg-[#1E1714] px-4 py-3 text-xs text-[#E7DEC8]/80">
                    Prototype Demo Confirmation — No live payment or kitchen order was processed.
                  </div>
                  {lastOrderSummary && (
                    <a
                      href={buildWhatsAppUrl(lastOrderSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C6A46C] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#120E0C] transition hover:bg-[#d8b882]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Order to WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 rounded-full border border-[#C6A46C] px-7 py-2.5 text-xs uppercase tracking-[0.2em] text-[#C6A46C] transition hover:bg-[#C6A46C] hover:text-[#120E0C]"
                  >
                    Return to Sanctuary
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Sparkles className="mb-4 h-8 w-8 text-[#C6A46C]/60" />
                  <h3 className="font-editorial text-2xl text-[#F6F1E9]">Your Bag Is Still</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#E7DEC8]/65">
                    Explore La Carte or our Culinary Atelier to compose your bespoke coffee and
                    patisserie tasting.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {cart.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-[#E7DEC8]/10 pb-5 last:border-none"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover border border-[#C6A46C]/20"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#C6A46C]">
                              {item.category}
                            </p>
                            <h4 className="font-editorial text-lg leading-snug text-[#F6F1E9]">
                              {item.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#E7DEC8]/40 transition hover:text-[#C6A46C]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-[#C6A46C]/30 bg-[#1E1714] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-0.5 text-[#E7DEC8] hover:text-[#C6A46C]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-medium">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="p-0.5 text-[#E7DEC8] hover:text-[#C6A46C]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-medium text-sm text-[#F6F1E9]">
                            ₹{(item.price * quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && !orderPlaced && (
              <div className="border-t border-[#C6A46C]/20 bg-[#1E1714]/80 px-6 py-5">
                <div className="space-y-2 text-xs text-[#E7DEC8]/75">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hospitality GST (5%)</span>
                    <span>₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="hairline-gold my-2" />
                  <div className="flex justify-between text-base font-medium text-[#F6F1E9]">
                    <span className="font-editorial text-xl">Total</span>
                    <span className="text-[#C6A46C]">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  data-cursor="ORDER"
                  className="mt-5 w-full rounded-full bg-[#C6A46C] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#120E0C] transition duration-300 hover:bg-[#d8b882]"
                >
                  Confirm Demo Tasting Order
                </button>

                <a
                  href={buildWhatsAppUrl(formatOrderWhatsAppText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="WHATSAPP"
                  className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border border-[#C6A46C]/45 py-3 text-xs uppercase tracking-[0.18em] text-[#F6F1E9] transition hover:border-[#C6A46C] hover:bg-[#C6A46C]/15"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#C6A46C]" />
                  <span>Send Bag via WhatsApp ({CONCIERGE_PHONE_DISPLAY})</span>
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
