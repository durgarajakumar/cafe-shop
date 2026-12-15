import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { FULL_MENU, MENU_CATEGORIES } from '../../data/aurelleData';
import { useAurelleStore } from '../../store/useAurelleStore';

export function Section6Menu() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const cart = useAurelleStore((s) => s.cart);
  const addToCart = useAurelleStore((s) => s.addToCart);
  const updateQuantity = useAurelleStore((s) => s.updateQuantity);
  const setCartOpen = useAurelleStore((s) => s.setCartOpen);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return FULL_MENU;
    return FULL_MENU.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  return (
    <section
      id="menu"
      className="relative border-t border-[#C6A46C]/15 bg-[#16110E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="micro-label text-[#C6A46C]">Section VI — La Carte</p>
            <h2 className="mt-2 font-editorial text-4xl font-light text-[#F6F1E9] sm:text-6xl">
              Curated <span className="italic text-[#C6A46C]">Table Offerings</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            data-cursor="TASTE"
            className="inline-flex items-center gap-3 self-start rounded-full border border-[#C6A46C]/45 bg-[#1E1714] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F6F1E9] transition hover:border-[#C6A46C] md:self-auto"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#C6A46C]" />
            <span>Tasting Bag ({totalCount})</span>
          </button>
        </div>

        {/* Animated Category Filter Pills with Framer Motion layoutId */}
        <div className="mb-12 flex flex-wrap gap-2 border-b border-[#E7DEC8]/10 pb-5">
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                data-cursor="EXPLORE"
                className={`relative px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors ${
                  isSelected
                    ? 'text-[#C6A46C]'
                    : 'text-[#E7DEC8]/65 hover:text-[#F6F1E9]'
                }`}
              >
                {category}
                {isSelected && (
                  <motion.div
                    layoutId="menuCategoryUnderline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#C6A46C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const inCart = cart.find((c) => c.item.id === item.id);
            const qty = inCart?.quantity ?? 0;

            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#C6A46C]/15 bg-[#1E1714]/70 transition-all duration-500 hover:border-[#C6A46C]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                {/* Curated Food Photography */}
                <div className="relative h-56 w-full overflow-hidden bg-[#120E0C]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1714] via-transparent to-transparent" />
                  {item.dietary && item.dietary.length > 0 && (
                    <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                      {item.dietary.slice(0, 2).map((badge) => (
                        <span
                          key={badge}
                          className={`rounded-full border px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] backdrop-blur-md ${
                            badge === 'Signature' || badge === 'Chef’s Atelier'
                              ? 'border-[#C6A46C]/60 bg-[#120E0C]/80 text-[#C6A46C]'
                              : 'border-[#E7DEC8]/25 bg-[#120E0C]/75 text-[#E7DEC8]'
                          }`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <p className="micro-label text-[9.5px] text-[#C6A46C]">
                        {item.category}
                      </p>
                      <span className="font-editorial text-xl text-[#C6A46C]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-editorial text-2xl leading-snug text-[#F6F1E9]">
                      {item.name}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#E7DEC8]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E7DEC8]/10 pt-4">
                    <span className="text-[11px] italic font-editorial text-[#E7DEC8]/60">
                      {item.tastingNotes.split('•')[0]}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        data-cursor="TASTE"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A46C]/50 px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#F6F1E9] transition hover:bg-[#C6A46C] hover:text-[#120E0C]"
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-2.5 rounded-full border border-[#C6A46C] bg-[#C6A46C]/15 px-3 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="text-[#F6F1E9] hover:text-[#C6A46C]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-semibold text-[#C6A46C]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="text-[#F6F1E9] hover:text-[#C6A46C]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
