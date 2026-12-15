import { MenuItem, SuiteId } from '../store/useAurelleStore';

export const CONCIERGE_PHONE_RAW = '916374205258';
export const CONCIERGE_PHONE_DISPLAY = '+91 63742 05258';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONCIERGE_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export const SANCTUARY_VIGNETTES = [
  {
    id: 'espresso-bar',
    number: '01',
    title: 'The Espresso Bar',
    subtitle: 'Monolithic Fluted Travertine & Brass',
    description:
      'Where single-origin harvests from Chikmagalur and Ethiopia are extracted under brass-clad precision at 9 bars of quiet pressure.',
    progressRange: [0.0, 0.26] as [number, number],
  },
  {
    id: 'velvet-salon',
    number: '02',
    title: 'The Velvet Salon',
    subtitle: 'Curved Bouclé & Brushed Walnut',
    description:
      'Low-slung Italian bouclé banquettes and hand-rubbed walnut paneling designed to soften acoustics and stretch afternoon conversations.',
    progressRange: [0.26, 0.52] as [number, number],
  },
  {
    id: 'sunlit-conservatory',
    number: '03',
    title: 'The Sunlit Conservatory',
    subtitle: 'Tuscan Olives & Arched Daylight',
    description:
      'Tall limestone arches frame living olive trees and travertine plinths, bathing morning service in dappled Mediterranean stillness.',
    progressRange: [0.52, 0.78] as [number, number],
  },
  {
    id: 'patisserie-counter',
    number: '04',
    title: 'The Patisserie Counter',
    subtitle: 'Haute Viennoiserie & Gold Leaf',
    description:
      'Warm butter lamination, single-estate Valrhona ganache, and plated entremets displayed beneath museum-grade glass cloches.',
    progressRange: [0.78, 1.0] as [number, number],
  },
];

export const ATELIER_CREATIONS: MenuItem[] = [
  {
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
  {
    id: 'salted-madagascar-caramel-latte',
    name: 'Salted Madagascar Caramel Iced Latte',
    category: 'Cold Coffee',
    price: 420,
    description:
      '24-hour Kyoto slow-drip cold brew layered over Madagascar Bourbon vanilla caramel, sea salt, and chilled oat-cream silk.',
    tastingNotes: 'Burnt Sugar • Bourbon Vanilla • Crisp Arabica',
    dietary: ['Signature', 'Vegan Option'],
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    isHot: false,
    atelierModelType: 'iced-latte',
  },
  {
    id: 'valrhona-pain-au-chocolat',
    name: 'Valrhona Pain au Chocolat',
    category: 'Artisanal Desserts',
    price: 360,
    description:
      '72-hour fermented Isigny Ste-Mère cultured butter dough folded around twin batons of 70% Valrhona Guanaja dark chocolate.',
    tastingNotes: 'Caramelized Crust • Dark Berry Cacao • Cultured Butter',
    dietary: ['Chef’s Atelier', 'Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
    isHot: true,
    atelierModelType: 'croissant',
  },
  {
    id: 'strawberry-mascarpone-cheesecake',
    name: 'Macerated Strawberry Mascarpone Cheesecake',
    category: 'Artisanal Desserts',
    price: 490,
    description:
      'Whipped Normandy mascarpone mousse over almond sablé, finished with Mahabaleshwar strawberries macerated in aged balsamic.',
    tastingNotes: 'Wild Strawberry • Cultured Cream • Almond Biscuit',
    dietary: ['Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
    isHot: false,
    atelierModelType: 'cheesecake',
  },
  {
    id: 'black-winter-truffle-tagliatelle',
    name: 'Black Winter Truffle Tagliatelle',
    category: 'Wood-Fired Pizza & Pasta',
    price: 980,
    description:
      'Hand-cut egg yolk ribbons tossed in 36-month Parmigiano Reggiano emulsion, mountain butter, and shaved Périgord black truffle.',
    tastingNotes: 'Forest Earth • Aged Parmesan • Silken Egg Dough',
    dietary: ['Signature', 'Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
    isHot: true,
    atelierModelType: 'pasta',
  },
  {
    id: 'wood-fired-burrata-pizza',
    name: 'Artisanal Wood-Fired Burrata Pizza',
    category: 'Wood-Fired Pizza & Pasta',
    price: 860,
    description:
      '48-hour sourdough blistered in our oak-fired oven with San Marzano DOP tomatoes, creamy Pugliese burrata, and sweet basil oil.',
    tastingNotes: 'Charred Oak • Sweet Tomato • Cold-Pressed Basil',
    dietary: ['Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    isHot: true,
    atelierModelType: 'pizza',
  },
  {
    id: 'aurelle-dark-chocolate-sphere',
    name: 'Aurelle 70% Dark Chocolate Sphere',
    category: 'Signature Specials',
    price: 590,
    description:
      'Hand-tempered dark cacao dome concealing espresso praline and hazelnut feuilletine, melted tableside with warm salted caramel.',
    tastingNotes: 'Warm Espresso • Roasted Praline • Deep Single-Origin Cacao',
    dietary: ['Signature', 'Gluten-Free Option'],
    image:
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
    isHot: false,
    atelierModelType: 'sphere',
  },
];

export const FULL_MENU: MenuItem[] = [
  ...ATELIER_CREATIONS,
  {
    id: 'single-origin-pour-over',
    name: 'Ethiopian Yirgacheffe V60 Pour Over',
    category: 'Hot Coffee',
    price: 360,
    description:
      'Washed heirloom beans brewed tableside in borosilicate glass, revealing jasmine aromatics and honeyed bergamot brightness.',
    tastingNotes: 'Jasmine Blossom • Bergamot • White Peach',
    dietary: ['Vegan Option', 'Gluten-Free Option'],
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'spiced-cardamom-cortado',
    name: 'Green Cardamom & Saffron Cortado',
    category: 'Hot Coffee',
    price: 340,
    description:
      'Velvety equal-parts espresso and steamed milk infused with crushed Malabar cardamom pods and Kashmiri saffron threads.',
    tastingNotes: 'Warm Spice • Floral Saffron • Dark Caramel',
    dietary: ['Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'yuzu-espresso-tonic',
    name: 'Yuzu Blossom Espresso Tonic',
    category: 'Cold Coffee',
    price: 390,
    description:
      'Bright Kenyan AA espresso floated over artisanal botanical tonic, Japanese yuzu juice, and charred rosemary.',
    tastingNotes: 'Crisp Citrus • Herbal Tonic • Blackcurrant',
    dietary: ['Vegan Option', 'Gluten-Free Option'],
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pistachio-praline-paris-brest',
    name: 'Bronte Pistachio Paris-Brest',
    category: 'Artisanal Desserts',
    price: 470,
    description:
      'Crisp choux crown filled with roasted Sicilian pistachio mousseline and a liquid praline heart.',
    tastingNotes: 'Roasted Pistachio • Toasted Choux • Fleur de Sel',
    dietary: ['Chef’s Atelier', 'Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'burrata-heirloom-tartine',
    name: 'Charred Sourdough & Whipped Ricotta Tartine',
    category: 'Starters',
    price: 540,
    description:
      'Country sourdough brushed with olive oil, crowned with lemon-thyme whipped ricotta, roasted figs, and wildflower honey.',
    tastingNotes: 'Sweet Fig • Lemon Thyme • Cultured Ricotta',
    dietary: ['Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'truffle-wild-mushroom-brioche',
    name: 'Morel & Wild Mushroom Brioche Toast',
    category: 'Starters',
    price: 620,
    description:
      'Toasted house brioche layered with cognac-glazed chanterelles, poached farm egg, and crispy sage.',
    tastingNotes: 'Woodland Mushroom • Brown Butter • Warm Sage',
    dietary: ['Signature', 'Vegetarian'],
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'herb-crusted-sea-bass',
    name: 'Pan-Seared Chilean Sea Bass & Saffron Velouté',
    category: 'Main Course',
    price: 1450,
    description:
      'Crisp-skinned fillet served over charred fennel, baby artichokes, and champagne saffron beurre blanc.',
    tastingNotes: 'Delicate Brine • Anise Fennel • Champagne Butter',
    dietary: ['Gluten-Free Option', 'Signature'],
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wild-porcini-risotto',
    name: 'Acquerello Aged Carnaroli Porcini Risotto',
    category: 'Main Course',
    price: 920,
    description:
      'Slow-simmered aged rice finished with roasted porcini essence, mascarpone, and crispy Jerusalem artichoke.',
    tastingNotes: 'Earthy Porcini • Aged Rice • Nutty Parmesan',
    dietary: ['Vegetarian', 'Gluten-Free Option'],
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'golden-hour-tasting-flight',
    name: 'The Aurelle Golden-Hour Tasting Flight',
    category: 'Signature Specials',
    price: 890,
    description:
      'Curated pairing of a single-origin espresso, botanical cold tonic, and two seasonal miniature haute-patisserie entremets.',
    tastingNotes: 'Curated Contrast • Florals • Dark Cacao',
    dietary: ['Chef’s Atelier', 'Signature'],
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  },
];

export const MENU_CATEGORIES = [
  'All',
  'Hot Coffee',
  'Cold Coffee',
  'Artisanal Desserts',
  'Starters',
  'Main Course',
  'Wood-Fired Pizza & Pasta',
  'Signature Specials',
] as const;

export interface SeatingZone {
  id: string;
  name: string;
  shortTitle: string;
  capacity: string;
  materials: string;
  ambiance: string;
  description: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export const SEATING_ZONES: SeatingZone[] = [
  {
    id: 'banquette',
    name: 'The Curved Velvet Banquette',
    shortTitle: 'Velvet Banquette',
    capacity: '2–4 Guests',
    materials: 'Italian Bouclé • Honed Travertine • Smoked Oak',
    ambiance: 'Warm pendant pools with hushed acoustic intimacy',
    description:
      'A sweeping sculptural embrace upholstered in ivory bouclé, anchored around fluted travertine pedestal tables.',
    cameraPos: [-3.4, 2.1, 4.2],
    cameraTarget: [-2.4, 0.7, 0.6],
  },
  {
    id: 'alcove',
    name: 'Intimate Couple Alcove',
    shortTitle: 'Couple Alcove',
    capacity: '2 Guests',
    materials: 'Burnished Brass • Espresso Saddle Leather • Walnut',
    ambiance: 'Candlelit corner retreat tucked beneath fluted arches',
    description:
      'Designed for unhurried mornings and whispered evenings, veiled by vertical walnut fins and a private brass sconce.',
    cameraPos: [3.2, 1.85, 3.8],
    cameraTarget: [2.5, 0.75, 0.8],
  },
  {
    id: 'window-gallery',
    name: 'Sunlit Window Gallery',
    shortTitle: 'Window Gallery',
    capacity: '2–3 Guests',
    materials: 'Belgian Linen • Brushed Limestone • Tuscan Olive',
    ambiance: 'Natural golden-hour shafts through 4-meter limestone arches',
    description:
      'High-backed gallery seating overlooking the courtyard olive planters, bathed in shifting natural light.',
    cameraPos: [-0.4, 2.3, 5.2],
    cameraTarget: [0, 1.0, -2.5],
  },
  {
    id: 'lounge-armchairs',
    name: 'Sculpted Lounge Armchairs',
    shortTitle: 'Lounge Armchairs',
    capacity: '2–4 Guests',
    materials: 'Raw Travertine • Mohair Velvet • Brushed Bronze',
    ambiance: 'Relaxed low-table posture ideal for pour-overs & patisserie',
    description:
      'Generous low-profile armchairs angled toward the espresso bar for contemplative afternoons and design monographs.',
    cameraPos: [2.8, 2.2, -3.5],
    cameraTarget: [1.6, 0.6, -1.2],
  },
  {
    id: 'family-table',
    name: 'Private Family Table',
    shortTitle: 'Family Table',
    capacity: '6–8 Guests',
    materials: 'Monolithic Breccia Marble • Hand-Rubbed Walnut',
    ambiance: 'Anchored beneath a linear champagne-brass chandelier',
    description:
      'A communal slab of veined marble crafted for lingering Sunday brunches and shared artisanal courses.',
    cameraPos: [0.2, 2.8, 4.4],
    cameraTarget: [0, 0.75, 0.4],
  },
];

export interface PrivateSuite {
  id: SuiteId;
  name: string;
  tagline: string;
  capacity: string;
  area: string;
  minimumSpend: string;
  description: string;
  amenities: string[];
}

export const PRIVATE_SUITES: PrivateSuite[] = [
  {
    id: 'romantic',
    name: 'THE ROMANTIC SUITE',
    tagline: 'Candlelit Sanctuary for Two',
    capacity: '2 Guests',
    area: '280 sq. ft. Private Alcove',
    minimumSpend: '₹6,500 Tasting Minimum',
    description:
      'Veiled behind sheer ivory linen drapery, bathed in beeswax amber candlelight, seasonal white florals, and dedicated table-side pour-over ceremony.',
    amenities: [
      'Private Brass-Bell Sommelier Service',
      'Bespoke Floral & Candlelight Styling',
      'Curated Vinyl Acoustic Backdrop',
      'Complimentary Valet & Late Evening Extension',
    ],
  },
  {
    id: 'friends',
    name: 'THE FRIENDS LOUNGE',
    tagline: 'Velvet Salon & Vinyl Listening Room',
    capacity: '6–8 Guests',
    area: '520 sq. ft. Acoustic Salon',
    minimumSpend: '₹18,000 Tasting Minimum',
    description:
      'Deep modular espresso-velvet sofas wrapped around travertine low tables, framed by warm brass sconces and a curated analog turntable console.',
    amenities: [
      'Dedicated Barista & Patisserie Flight',
      'Curated Analog Vinyl Listening Library',
      'Custom Celebration Cake & Dessert Plinth',
      'Acoustic Privacy with Dimmable Amber Lighting',
    ],
  },
  {
    id: 'signature',
    name: 'THE SIGNATURE SALON',
    tagline: 'Monolithic Marble Chef’s Dining Room',
    capacity: '10–14 Guests',
    area: '840 sq. ft. Architectural Wing',
    minimumSpend: '₹38,000 Tasting Minimum',
    description:
      'A grand monolithic Calacatta Viola marble table seated beneath a sculptural champagne-gold chandelier, crafted for private tastings and executive salons.',
    amenities: [
      'Dedicated Sommelier & Head Barista',
      'Bespoke 5-Course Chef’s Atelier Menu',
      'Private Courtyard Terrace Access',
      'Personalized Calligraphy Menus for Every Guest',
    ],
  },
];

export const RESERVATION_TIME_SLOTS = [
  '09:30 AM',
  '11:30 AM',
  '01:30 PM',
  '04:00 PM',
  '06:30 PM',
  '08:30 PM',
  '10:00 PM',
];
