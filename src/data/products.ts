export interface Category {
  id: string;
  name: string;
  tagline: string;
  image: string;
  alt: string;
  row: 'top' | 'bottom';
  relatedProductId?: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryLabel: string;
  price: number;
  rating: string;
  reviewCount: number;
  shortSpec: string;
  quickViewDesc: string;
  badge?: {
    label: string;
    tone: 'lime' | 'yellow';
  };
  image: string;
  alt: string;
  flavours: string[];
  defaultFlavour: string;
  highlights: string[];
}

export interface WhyChooseItem {
  id: string;
  icon: 'leaf' | 'shield' | 'zap' | 'dumbbell';
  title: string;
  description: string;
  accent: 'lime' | 'yellow';
}

export interface Review {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  flavour: string;
  image: string;
  quantity: number;
}

export const ASSETS = {
  heroStack: '/assets/aistudio/image_1_21bd1110.png',
  mission: '/assets/aistudio/image_2_906fc7b0.png',
  whey: '/assets/aistudio/image_3_fb9b6db6.png',
  massGainer: '/assets/aistudio/image_4_352ed681.png',
  creatine: '/assets/aistudio/image_5_dc103e0e.png',
  preWorkout: '/assets/aistudio/image_6_a0abd4c7.png',
  bcaa: '/assets/aistudio/image_7_88cf2823.png',
  proteinBars: '/assets/aistudio/image_8_ff3730b1.png',
  multivitamins: '/assets/aistudio/multivitamins.png',
  avatarMarcus: '/assets/aistudio/image_9_811b5990.png',
  avatarZara: '/assets/aistudio/image_10_5d4b4c84.png',
  avatarDevon: '/assets/aistudio/image_11_082d4264.png',
};

export const CATEGORIES: Category[] = [
  {
    id: 'whey-protein',
    name: 'Whey Protein',
    tagline: 'Lean muscle recovery',
    image: ASSETS.whey,
    alt: 'Whey Protein Isolate tub',
    row: 'top',
    relatedProductId: 'ignite-whey-isolate',
  },
  {
    id: 'mass-gainers',
    name: 'Mass Gainers',
    tagline: 'Clean caloric surplus',
    image: ASSETS.massGainer,
    alt: 'Mass Gainers tub',
    row: 'top',
  },
  {
    id: 'creatine',
    name: 'Creatine Monohydrate',
    tagline: 'Explosive ATP power',
    image: ASSETS.creatine,
    alt: 'Creatine Monohydrate jar',
    row: 'top',
    relatedProductId: 'pure-creatine-mono',
  },
  {
    id: 'pre-workout',
    name: 'Pre-Workout',
    tagline: 'Laser focus & pump',
    image: ASSETS.preWorkout,
    alt: 'Pre-Workout tub',
    row: 'top',
    relatedProductId: 'volt-pre-workout',
  },
  {
    id: 'bcaa-eaa',
    name: 'BCAA & EAA',
    tagline: 'Intra-workout hydration & repair',
    image: ASSETS.bcaa,
    alt: 'BCAA and EAA hydration powder',
    row: 'bottom',
    relatedProductId: 'hydro-bcaa-eaa',
  },
  {
    id: 'protein-bars',
    name: 'Protein Bars',
    tagline: '20g crunch fuel on the move',
    image: ASSETS.proteinBars,
    alt: 'PROTEIN X high protein bars',
    row: 'bottom',
  },
  {
    id: 'multivitamins',
    name: 'Multivitamins',
    tagline: 'Daily micronutrient defense',
    image: ASSETS.multivitamins,
    alt: 'Multivitamins daily performance bottle',
    row: 'bottom',
  },
];

export const HERO_STACK_PRODUCT: Product = {
  id: 'ignite-whey-pre-stack',
  name: 'Ignite Whey + Pre-Stack',
  categoryId: 'whey-protein',
  categoryLabel: 'NEW DROP · VOLT SERIES',
  price: 89.99,
  rating: '4.9',
  reviewCount: 142,
  shortSpec: 'Ignite Whey Isolate + Volt Pre-Workout Bundle',
  quickViewDesc:
    'Our flagship two-tub performance stack combining 27g cold-filtered Whey Protein Isolate with clinical-dose Volt Pre-Workout. Save $7.99 over buying individually.',
  badge: { label: 'NEW DROP', tone: 'yellow' },
  image: ASSETS.heroStack,
  alt: 'PROTEIN X Whey Isolate and Pre-Workout matte black and electric lime supplement tubs',
  flavours: ['Electric Vanilla + Sour Lime', 'Dark Cacao + Yuzu Rush', 'Matcha Ice + Berry Pulse'],
  defaultFlavour: 'Electric Vanilla + Sour Lime',
  highlights: [
    '27g pure whey isolate per scoop',
    '8g L-Citrulline + 300mg natural caffeine',
    'Informed-Sport banned-substance tested',
  ],
};

export const BEST_SELLERS: Product[] = [
  {
    id: 'ignite-whey-isolate',
    name: 'Ignite Whey Isolate',
    categoryId: 'whey-protein',
    categoryLabel: 'Whey Protein',
    price: 54.99,
    rating: '4.9',
    reviewCount: 418,
    shortSpec: '27g protein · 0g sugar · 30 servings',
    quickViewDesc:
      '27g Cold-Filtered Grass-Fed Whey Isolate · 6.2g BCAAs · 0g Added Sugar · 110 kcal per scoop.',
    badge: { label: '#1 SELLER', tone: 'lime' },
    image: ASSETS.whey,
    alt: 'Ignite Whey Isolate tub',
    flavours: ['Electric Vanilla', 'Dark Cacao', 'Matcha Ice'],
    defaultFlavour: 'Electric Vanilla',
    highlights: [
      'Cold-filtered micro-fraction whey isolate',
      'Zero amino spiking or artificial dyes',
      'Instant mixability in cold water',
    ],
  },
  {
    id: 'volt-pre-workout',
    name: 'Volt Pre-Workout',
    categoryId: 'pre-workout',
    categoryLabel: 'Pre-Workout',
    price: 42.99,
    rating: '4.8',
    reviewCount: 294,
    shortSpec: '8g Citrulline · 300mg Natural Caffeine',
    quickViewDesc:
      '8g L-Citrulline Malate · 3.2g Beta-Alanine · 300mg Natural Caffeine for sustained power and focus.',
    badge: { label: 'HIGH STIM', tone: 'yellow' },
    image: ASSETS.preWorkout,
    alt: 'Volt Pre-Workout tub',
    flavours: ['Sour Lime', 'Yuzu Rush', 'Berry Pulse'],
    defaultFlavour: 'Sour Lime',
    highlights: [
      'Clinical 8g L-Citrulline pump dose',
      'Smooth natural caffeine with L-Theanine',
      'Zero afternoon energy crash',
    ],
  },
  {
    id: 'pure-creatine-mono',
    name: 'Pure Creatine Mono',
    categoryId: 'creatine',
    categoryLabel: 'Creatine Monohydrate',
    price: 29.99,
    rating: '5.0',
    reviewCount: 612,
    shortSpec: '5g Micronized · 60 servings',
    quickViewDesc:
      '5g Ultra-Micronized 200-Mesh Creatine Monohydrate · Zero fillers · Third-party tested for purity.',
    image: ASSETS.creatine,
    alt: 'Pure Creatine Monohydrate jar',
    flavours: ['Unflavored', 'Citrus Zing'],
    defaultFlavour: 'Unflavored',
    highlights: [
      '200-mesh micronized for grit-free mixing',
      '100% pure single-ingredient creatine',
      'Third-party tested for heavy metals',
    ],
  },
  {
    id: 'hydro-bcaa-eaa',
    name: 'Hydro BCAA + EAA',
    categoryId: 'bcaa-eaa',
    categoryLabel: 'BCAA & EAA',
    price: 36.99,
    rating: '4.9',
    reviewCount: 185,
    shortSpec: '7g Aminos · Electrolytes · 30 servings',
    quickViewDesc:
      '7g Essential & Branched-Chain Amino Acids · Coconut Water Powder + Sea Salt Electrolytes.',
    image: ASSETS.bcaa,
    alt: 'Hydro BCAA + EAA powder jar',
    flavours: ['Kiwi Lime', 'Mango Frost'],
    defaultFlavour: 'Kiwi Lime',
    highlights: [
      'Full-spectrum EAA + 2:1:1 BCAA ratio',
      'Replenishes sodium, potassium & magnesium',
      'Zero sugar, zero synthetic colors',
    ],
  },
];

export const ALL_CATALOG_PRODUCTS: Product[] = [
  ...BEST_SELLERS,
  HERO_STACK_PRODUCT,
  {
    id: 'volt-mass-gainer',
    name: 'Apex Mass Gainer',
    categoryId: 'mass-gainers',
    categoryLabel: 'Mass Gainers',
    price: 64.99,
    rating: '4.8',
    reviewCount: 136,
    shortSpec: '50g protein · 120g clean carbs · 16 servings',
    quickViewDesc:
      'Clean caloric surplus formula powered by oat flour, sweet potato carbs, and 50g cold-filtered whey.',
    image: ASSETS.massGainer,
    alt: 'Mass Gainers tub',
    flavours: ['Double Chocolate', 'Vanilla Malt'],
    defaultFlavour: 'Double Chocolate',
    highlights: [
      'Whole-food carb blend with zero maltodextrin',
      'Digestive enzymes for effortless absorption',
      'Third-party tested per batch',
    ],
  },
  {
    id: 'volt-protein-bars',
    name: 'Volt Crunch Protein Bars',
    categoryId: 'protein-bars',
    categoryLabel: 'Protein Bars',
    price: 34.99,
    rating: '4.9',
    reviewCount: 229,
    shortSpec: '20g protein · 2g sugar · 12 bars',
    quickViewDesc:
      'Multi-layered high-protein crisp bars with real cocoa nibs and 20g whey isolate protein per bar.',
    image: ASSETS.proteinBars,
    alt: 'PROTEIN X high protein bars',
    flavours: ['Dark Cacao Mint', 'Peanut Butter Volt'],
    defaultFlavour: 'Dark Cacao Mint',
    highlights: [
      '20g protein with only 2g sugar',
      'Baked soft core with crunchy crisp layer',
      'No palm oil or sugar alcohols crash',
    ],
  },
  {
    id: 'daily-multivitamin',
    name: 'Kinetic Daily Multi',
    categoryId: 'multivitamins',
    categoryLabel: 'Multivitamins',
    price: 27.99,
    rating: '4.9',
    reviewCount: 164,
    shortSpec: '26 vitamins & minerals · 60 caps',
    quickViewDesc:
      'High-absorption chelated minerals, Vitamin D3+K2, and methylated B-complex formulated for athletes.',
    image: ASSETS.multivitamins,
    alt: 'Multivitamins daily performance bottle',
    flavours: ['Unflavored Capsules'],
    defaultFlavour: 'Unflavored Capsules',
    highlights: [
      'Chelated minerals for superior bioavailability',
      'Supports immunity, joints, and energy',
      'Once-daily two-capsule protocol',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'quality',
    icon: 'leaf',
    title: 'Premium Quality Ingredients',
    description:
      'Grass-fed whey isolate and patented bioavailable compounds with zero artificial dyes or fillers.',
    accent: 'lime',
  },
  {
    id: 'trusted',
    icon: 'shield',
    title: 'Trusted Nutrition',
    description:
      'Every batch is independently third-party tested for heavy metals, potency, and macro accuracy.',
    accent: 'yellow',
  },
  {
    id: 'performance',
    icon: 'zap',
    title: 'Performance Focused',
    description:
      'Formulated with sports nutritionists to maximize strength output, endurance, and rapid recovery.',
    accent: 'lime',
  },
  {
    id: 'goals',
    icon: 'dumbbell',
    title: 'Designed for Every Fitness Goal',
    description:
      'Whether cutting, lean bulking, or training for a hybrid race, our stacks scale with your program.',
    accent: 'yellow',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'marcus',
    quote:
      '"Ignite Whey mixes effortlessly in cold water with zero chalkiness. Electric Vanilla tastes like an actual milkshake without wrecking my macros."',
    name: 'Marcus Chen',
    role: 'Powerlifter · Verified Buyer',
    avatar: ASSETS.avatarMarcus,
    rating: 5,
  },
  {
    id: 'zara',
    quote:
      '"Volt Pre-Workout gives me clean, dialed-in energy for 6 AM track sessions with zero crash at my desk afterward. Sour Lime is unmatched."',
    name: 'Zara Al-Mansoor',
    role: 'Hybrid Runner · Verified Buyer',
    avatar: ASSETS.avatarZara,
    rating: 5,
  },
  {
    id: 'devon',
    quote:
      '"Finally a brand that publishes full third-party lab results and keeps the formula clean. My recovery between heavy squat days is noticeably faster."',
    name: 'Devon Brooks',
    role: 'Strength Coach · Verified Buyer',
    avatar: ASSETS.avatarDevon,
    rating: 5,
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    productId: 'ignite-whey-isolate',
    name: 'Ignite Whey Isolate',
    price: 54.99,
    flavour: 'Electric Vanilla',
    image: ASSETS.whey,
    quantity: 1,
  },
  {
    productId: 'pure-creatine-mono',
    name: 'Pure Creatine Mono',
    price: 29.99,
    flavour: 'Unflavored',
    image: ASSETS.creatine,
    quantity: 1,
  },
];

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
