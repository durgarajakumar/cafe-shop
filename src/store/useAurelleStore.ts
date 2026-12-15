import { create } from 'zustand';

export type SuiteId = 'romantic' | 'friends' | 'signature';
export type SuiteMood = 'golden' | 'candlelit';
export type CursorVariant = 'default' | 'pointer' | 'label';

export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'Hot Coffee'
    | 'Cold Coffee'
    | 'Artisanal Desserts'
    | 'Starters'
    | 'Main Course'
    | 'Wood-Fired Pizza & Pasta'
    | 'Signature Specials';
  price: number;
  description: string;
  tastingNotes: string;
  dietary?: ('Vegetarian' | 'Signature' | 'Vegan Option' | 'Gluten-Free Option' | 'Chef’s Atelier')[];
  image: string;
  isHot?: boolean;
  atelierModelType?: 'cappuccino' | 'iced-latte' | 'croissant' | 'cheesecake' | 'pasta' | 'pizza' | 'sphere';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface AurelleState {
  // Entrance & Tour
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  hasEntered: boolean;
  isEntering: boolean;
  triggerEntrance: () => void;
  finishEntrance: () => void;
  sanctuaryProgress: number;
  setSanctuaryProgress: (p: number) => void;

  // Culinary Atelier (Section 3)
  activeAtelierIndex: number;
  setActiveAtelierIndex: (idx: number) => void;

  // Seating Salon (Section 4)
  activeSeatingId: string;
  setActiveSeatingId: (id: string) => void;

  // Private Dining Suites (Section 5)
  activeSuiteId: SuiteId;
  setActiveSuiteId: (id: SuiteId) => void;
  suiteMood: SuiteMood;
  toggleSuiteMood: () => void;
  setSuiteMood: (mood: SuiteMood) => void;

  // Concierge Sync (Section 8)
  preferredSeating: string;
  setPreferredSeating: (seating: string) => void;
  preferredRoom: string;
  setPreferredRoom: (room: string) => void;

  // Cart / Tasting Bag
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;

  // Audio & Cursor
  audioEnabled: boolean;
  toggleAudio: () => void;
  cursorLabel: string | null;
  cursorVariant: CursorVariant;
  setCursor: (label: string | null, variant?: CursorVariant) => void;

  // WebGL support
  webglSupported: boolean;
  setWebglSupported: (supported: boolean) => void;
}

export const useAurelleStore = create<AurelleState>((set) => ({
  preloaderDone: false,
  setPreloaderDone: (done) => set({ preloaderDone: done }),

  hasEntered: false,
  isEntering: false,
  triggerEntrance: () => set({ isEntering: true }),
  finishEntrance: () => set({ isEntering: false, hasEntered: true }),

  sanctuaryProgress: 0,
  setSanctuaryProgress: (p) => set({ sanctuaryProgress: p }),

  activeAtelierIndex: 0,
  setActiveAtelierIndex: (idx) => set({ activeAtelierIndex: idx }),

  activeSeatingId: 'banquette',
  setActiveSeatingId: (id) => set({ activeSeatingId: id }),

  activeSuiteId: 'romantic',
  setActiveSuiteId: (id) => set({ activeSuiteId: id }),
  suiteMood: 'golden',
  toggleSuiteMood: () =>
    set((state) => ({ suiteMood: state.suiteMood === 'golden' ? 'candlelit' : 'golden' })),
  setSuiteMood: (mood) => set({ suiteMood: mood }),

  preferredSeating: 'The Curved Velvet Banquette',
  setPreferredSeating: (seating) => set({ preferredSeating: seating }),
  preferredRoom: 'Main Sanctuary Dining',
  setPreferredRoom: (room) => set({ preferredRoom: room }),

  cart: [
    {
      item: {
        id: 'gold-crema-cappuccino',
        name: 'Signature Gold-Crema Cappuccino',
        category: 'Hot Coffee',
        price: 380,
        description:
          'Double-ristretto Chikmagalur estate espresso crowned with micro-foamed Jersey milk and 24-karat edible champagne gold dust.',
        tastingNotes: 'Roasted Hazelnut • Toasted Brioche • Velvety Cacao',
        dietary: ['Signature', 'Vegetarian'],
        image:
          'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80',
        isHot: true,
        atelierModelType: 'cappuccino',
      },
      quantity: 1,
    },
  ],
  isCartOpen: false,
  setCartOpen: (open) => set({ isCartOpen: open }),
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((c) => c.item.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
          ),
        };
      }
      return { cart: [...state.cart, { item, quantity: 1 }] };
    }),
  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((c) => c.item.id !== id) })),
  updateQuantity: (id, delta) =>
    set((state) => ({
      cart: state.cart
        .map((c) => (c.item.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    })),
  clearCart: () => set({ cart: [] }),

  audioEnabled: false,
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),

  cursorLabel: null,
  cursorVariant: 'default',
  setCursor: (label, variant = label ? 'label' : 'default') =>
    set({ cursorLabel: label, cursorVariant: variant }),

  webglSupported: true,
  setWebglSupported: (supported) => set({ webglSupported: supported }),
}));
