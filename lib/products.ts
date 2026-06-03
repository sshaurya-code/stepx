export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  categoryLabel: string;
  image: string;
  images: string[];
  stock: number;
  badge?: string;
  features: string[];
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
}

const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "StepX Height Pro Insoles",
    slug: "height-pro-insoles",
    tagline: "Look Taller Instantly",
    description:
      "Add up to 2.5 inches of hidden height effortlessly. Premium EVA foam construction fits invisibly inside any shoe, giving you an instant confidence boost. Three removable layers let you control exactly how much lift you want.",
    price: 899,
    originalPrice: 1499,
    discount: 40,
    category: "height-insoles",
    categoryLabel: "Height Insoles",
    image: U("1542291026-7eec264c27ff"),
    images: [
      U("1542291026-7eec264c27ff"),
      U("1584735175315-9d5df23be620"),
      U("1606107557195-0e29a4b5b4aa"),
    ],
    stock: 47,
    badge: "🔥 Best Seller",
    isBestseller: true,
    features: [
      "Adds up to 2.5 inches of hidden height",
      "3 removable layers – choose your lift",
      "Invisible inside any shoe",
      "Premium EVA foam – all-day comfort",
      "Non-slip base for stability",
      "Trimmable to fit any shoe size",
    ],
    rating: 4.8,
    reviewCount: 2847,
  },
  {
    id: "2",
    name: "StepX Sport Pro Insoles",
    slug: "sport-pro-insoles",
    tagline: "Engineered for Performance",
    description:
      "Built for athletes who push limits. Our sport-grade insoles deliver superior arch support, shock absorption, and energy return with every step. Ideal for running, gym, and high-impact sports.",
    price: 699,
    originalPrice: 1199,
    discount: 42,
    category: "sports-insoles",
    categoryLabel: "Sports Insoles",
    image: U("1571019614242-c5c5dee9f50b"),
    images: [
      U("1571019614242-c5c5dee9f50b"),
      U("1542291026-7eec264c27ff"),
      U("1595341888016-a392ef81b7de"),
    ],
    stock: 83,
    badge: "⚡ Top Rated",
    isBestseller: true,
    features: [
      "Medical-grade arch support",
      "Dual-layer shock absorption",
      "Moisture-wicking top cover",
      "Energy-return foam technology",
      "Deep heel cup for stability",
      "Fits sports shoes, running shoes, gym shoes",
    ],
    rating: 4.7,
    reviewCount: 1923,
  },
  {
    id: "3",
    name: "StepX Arch Relief Insoles",
    slug: "arch-relief-insoles",
    tagline: "Zero Pain. All Day.",
    description:
      "Designed for flat feet and plantar fasciitis. Our orthopedic-grade insoles redistribute pressure evenly across your foot, eliminating heel pain, arch pain, and standing fatigue so you can stay on your feet all day.",
    price: 599,
    originalPrice: 999,
    discount: 40,
    category: "flat-feet-insoles",
    categoryLabel: "Flat Feet Insoles",
    image: U("1595341888016-a392ef81b7de"),
    images: [
      U("1595341888016-a392ef81b7de"),
      U("1584735175315-9d5df23be620"),
      U("1571019614242-c5c5dee9f50b"),
    ],
    stock: 62,
    badge: "🩺 Doctor Approved",
    features: [
      "Orthopedic arch support for flat feet",
      "Plantar fasciitis pain relief",
      "Even pressure distribution",
      "Anti-fatigue cushioning",
      "Suitable for all-day wear",
      "Works in casual & office shoes",
    ],
    rating: 4.9,
    reviewCount: 3411,
  },
  {
    id: "4",
    name: "StepX Cloud Comfort Socks",
    slug: "cloud-comfort-socks",
    tagline: "Walk on Clouds",
    description:
      "Ultra-premium cushioned socks that feel like walking on air. Made with a thick terry-loop base on the sole, reinforced heel & toe, and seamless toe closure. Your feet will thank you.",
    price: 449,
    originalPrice: 699,
    discount: 36,
    category: "socks",
    categoryLabel: "Premium Socks",
    image: U("1556909114-f6e7ad7d3136"),
    images: [
      U("1556909114-f6e7ad7d3136"),
      U("1584735175315-9d5df23be620"),
    ],
    stock: 120,
    badge: "3-Pack",
    isNew: true,
    features: [
      "3 pairs per pack",
      "Ultra-thick terry cushioning",
      "Seamless toe for zero friction",
      "Reinforced heel & toe zones",
      "Moisture-wicking cotton blend",
      "Anti-slip silicone sole dots",
    ],
    rating: 4.6,
    reviewCount: 1247,
  },
  {
    id: "5",
    name: "StepX FreshFit Gym Socks",
    slug: "freshfit-gym-socks",
    tagline: "Train Hard. Stay Fresh.",
    description:
      "Anti-odor gym socks engineered for intense workouts. Silver-ion technology neutralizes odor-causing bacteria, while the ventilated mesh top keeps your feet cool even during the toughest sessions.",
    price: 399,
    originalPrice: 599,
    discount: 33,
    category: "socks",
    categoryLabel: "Gym Socks",
    image: U("1571019614242-c5c5dee9f50b"),
    images: [U("1571019614242-c5c5dee9f50b"), U("1556909114-f6e7ad7d3136")],
    stock: 95,
    badge: "3-Pack",
    features: [
      "3 pairs per pack",
      "Silver-ion anti-odor technology",
      "Ventilated mesh top panel",
      "Extra-cushioned sole zone",
      "High-elastic ankle band",
      "Quick-dry performance fabric",
    ],
    rating: 4.5,
    reviewCount: 889,
  },
  {
    id: "6",
    name: "StepX Compress Pro Socks",
    slug: "compress-pro-socks",
    tagline: "Recover Faster",
    description:
      "Medical-grade graduated compression socks (15–25 mmHg) that improve circulation, reduce swelling, and speed up muscle recovery. Perfect for long flights, standing jobs, or post-workout recovery.",
    price: 549,
    originalPrice: 899,
    discount: 39,
    category: "socks",
    categoryLabel: "Compression Socks",
    image: U("1584735175315-9d5df23be620"),
    images: [U("1584735175315-9d5df23be620"), U("1556909114-f6e7ad7d3136")],
    stock: 58,
    features: [
      "Graduated compression 15–25 mmHg",
      "Improves blood circulation",
      "Reduces muscle fatigue & swelling",
      "Great for travel, office, post-run",
      "Soft breathable nylon blend",
      "Available in S/M and L/XL",
    ],
    rating: 4.7,
    reviewCount: 1102,
  },
  {
    id: "7",
    name: "StepX Arch Support Sleeve",
    slug: "arch-support-sleeve",
    tagline: "Instant Arch Relief",
    description:
      "A sleek, low-profile arch support sleeve that wraps your foot in targeted compression. Wear it inside any shoe or barefoot at home. Works great for plantar fasciitis, arch pain, and overpronation.",
    price: 349,
    originalPrice: 599,
    discount: 42,
    category: "recovery",
    categoryLabel: "Recovery",
    image: U("1606107557195-0e29a4b5b4aa"),
    images: [U("1606107557195-0e29a4b5b4aa"), U("1595341888016-a392ef81b7de")],
    stock: 71,
    features: [
      "360° arch compression support",
      "Slim enough to wear in any shoe",
      "Gel pad for targeted relief",
      "Breathable knit fabric",
      "Machine washable",
      "One size fits most (trimmable)",
    ],
    rating: 4.4,
    reviewCount: 634,
  },
  {
    id: "8",
    name: "StepX Recovery Foot Roller",
    slug: "recovery-foot-roller",
    tagline: "Self-Massage Anytime",
    description:
      "A deep-tissue foot massager roller that melts away tension in minutes. Textured nodules target pressure points to relieve plantar fasciitis pain, arch tension, and heel soreness. Use at your desk or after workouts.",
    price: 799,
    originalPrice: 1299,
    discount: 38,
    category: "recovery",
    categoryLabel: "Recovery",
    image: U("1570172619644-dfd03ed5d881"),
    images: [U("1570172619644-dfd03ed5d881"), U("1595341888016-a392ef81b7de")],
    stock: 34,
    badge: "🌟 New Arrival",
    isNew: true,
    features: [
      "360° massage nodule pattern",
      "Deep tissue plantar fascia relief",
      "Stimulates circulation & recovery",
      "Anti-slip base – stays in place",
      "Compact – fits under any desk",
      "Premium ABS + TPR materials",
    ],
    rating: 4.6,
    reviewCount: 421,
  },
  {
    id: "9",
    name: "StepX Crease Protectors",
    slug: "crease-protectors",
    tagline: "Keep Your Sneakers Fresh",
    description:
      "Never crease your favorite sneakers again. Our flexible force-field shields maintain the shape of your shoe's toe box, protecting that perfect box-fresh look. Compatible with most sneaker brands.",
    price: 299,
    originalPrice: 499,
    discount: 40,
    category: "sneaker-care",
    categoryLabel: "Sneaker Care",
    image: U("1584735175315-9d5df23be620"),
    images: [U("1584735175315-9d5df23be620"), U("1542291026-7eec264c27ff")],
    stock: 88,
    isNew: true,
    features: [
      "Prevents toe-box creasing",
      "Flexible yet firm protection",
      "Compatible with Nike, Adidas, Jordan, Puma",
      "Adjustable heel strap",
      "Fits sizes 6–12",
      "Odorless, skin-safe materials",
    ],
    rating: 4.3,
    reviewCount: 312,
  },
  {
    id: "10",
    name: "StepX Heel Cushion Pads",
    slug: "heel-cushion-pads",
    tagline: "Bye-Bye Heel Pain",
    description:
      "Self-adhesive silicone heel pads that stick inside any shoe. The gel cup cradles your heel, absorbs shock, and prevents heel slippage. A ₹299 fix for a problem that's been hurting you for years.",
    price: 299,
    originalPrice: 499,
    discount: 40,
    category: "recovery",
    categoryLabel: "Recovery",
    image: U("1606107557195-0e29a4b5b4aa"),
    images: [U("1606107557195-0e29a4b5b4aa"), U("1595341888016-a392ef81b7de")],
    stock: 115,
    features: [
      "Medical-grade silicone gel",
      "Self-adhesive – stays in place",
      "Shock-absorbing heel cup",
      "Prevents heel slippage",
      "Works in any shoe",
      "Washable & reusable",
    ],
    rating: 4.5,
    reviewCount: 788,
  },
];

export const CATEGORIES = [
  { value: "all", label: "All Products" },
  { value: "height-insoles", label: "Height Insoles" },
  { value: "sports-insoles", label: "Sports Insoles" },
  { value: "flat-feet-insoles", label: "Flat Feet Insoles" },
  { value: "socks", label: "Socks" },
  { value: "recovery", label: "Recovery" },
  { value: "sneaker-care", label: "Sneaker Care" },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(cat: string): Product[] {
  if (cat === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === cat);
}

export const HERO_PRODUCTS = PRODUCTS.slice(0, 3);
