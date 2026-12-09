export type Category =
  | "Audio"
  | "Computing"
  | "Wearables"
  | "Photography"
  | "Gaming"
  | "Mobile";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  badge?: "Best Seller" | "New" | "Sale";
  featured: boolean;
}

export const CATEGORIES: Category[] = [
  "Audio",
  "Computing",
  "Wearables",
  "Photography",
  "Gaming",
  "Mobile",
];

const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;

export const PRODUCTS: Product[] = [
  {
    id: "p01",
    slug: "aurora-wireless-headphones",
    name: "Aurora Wireless Headphones",
    tagline: "Studio sound, zero wires",
    description:
      "Flagship over-ear headphones with active noise cancellation, 40-hour battery life and warm, detailed sound. Memory-foam earcups and a foldable design make them the perfect travel companion.",
    price: 199.99,
    originalPrice: 249.99,
    category: "Audio",
    image: img("photo-1505740420928-5e560c06d30e"),
    rating: 4.8,
    reviews: 324,
    stock: 14,
    badge: "Best Seller",
    featured: true,
  },
  {
    id: "p02",
    slug: "pulse-smartwatch-series-5",
    name: "Pulse Smartwatch Series 5",
    tagline: "Your health, on your wrist",
    description:
      "A bright always-on AMOLED display, heart-rate and sleep tracking, GPS and 7-day battery life. Water resistant to 50m and compatible with iOS and Android.",
    price: 249.0,
    category: "Wearables",
    image: img("photo-1546868871-7041f2a55e12"),
    rating: 4.7,
    reviews: 512,
    stock: 22,
    badge: "New",
    featured: true,
  },
  {
    id: "p03",
    slug: "echo-smart-speaker",
    name: "Echo Smart Speaker",
    tagline: "Room-filling sound, voice control",
    description:
      "A compact smart speaker with 360° sound, built-in voice assistant and multi-room support. Control your music, lights and routines hands-free.",
    price: 89.99,
    category: "Audio",
    image: img("photo-1608043152269-423dbba4e7e1"),
    rating: 4.6,
    reviews: 198,
    stock: 30,
    featured: false,
  },
  {
    id: "p04",
    slug: "nova-ultrabook-14",
    name: 'Nova Ultrabook 14"',
    tagline: "Featherlight power for work anywhere",
    description:
      "A 14-inch ultrabook with a 2.8K display, the latest-generation processor, 16 GB of RAM and a 512 GB SSD — all in a 1.2 kg aluminum body with 18-hour battery life.",
    price: 1199.0,
    originalPrice: 1399.0,
    category: "Computing",
    image: img("photo-1496181133206-80ce9b88a853"),
    rating: 4.9,
    reviews: 156,
    stock: 8,
    badge: "Sale",
    featured: true,
  },
  {
    id: "p05",
    slug: "tactile-mechanical-keyboard",
    name: "Tactile Mechanical Keyboard",
    tagline: "Every keystroke, exactly right",
    description:
      "Hot-swappable mechanical keyboard with tactile switches, per-key RGB backlighting, PBT keycaps and a solid aluminum frame. Connects via Bluetooth, 2.4 GHz or USB-C.",
    price: 129.99,
    category: "Computing",
    image: img("photo-1587829741301-dc798b83add3"),
    rating: 4.8,
    reviews: 287,
    stock: 18,
    featured: false,
  },
  {
    id: "p06",
    slug: "swift-wireless-mouse",
    name: "Swift Wireless Mouse",
    tagline: "Precision that keeps up with you",
    description:
      "An ergonomic wireless mouse with a 4000 DPI sensor, silent clicks and 12-month battery life. Works on any surface, including glass.",
    price: 59.99,
    category: "Computing",
    image: img("photo-1527864550417-7fd91fc51a46"),
    rating: 4.5,
    reviews: 143,
    stock: 41,
    featured: false,
  },
  {
    id: "p07",
    slug: "vision-27-4k-monitor",
    name: 'Vision 27" 4K Monitor',
    tagline: "Color you can trust",
    description:
      "A 27-inch 4K IPS monitor covering 99% of sRGB, with HDR support, USB-C power delivery and ultra-thin bezels. Ideal for design, code and movies.",
    price: 349.99,
    originalPrice: 399.99,
    category: "Computing",
    image: img("photo-1527443224154-c4a3942d3acf"),
    rating: 4.7,
    reviews: 96,
    stock: 11,
    badge: "Sale",
    featured: true,
  },
  {
    id: "p08",
    slug: "airbuds-pro-earbuds",
    name: "AirBuds Pro Earbuds",
    tagline: "Big sound, pocket size",
    description:
      "True wireless earbuds with adaptive noise cancellation, spatial audio and wireless charging. Up to 30 hours of total playtime with the charging case.",
    price: 149.99,
    category: "Audio",
    image: img("photo-1590658268037-6bf12165a8df"),
    rating: 4.6,
    reviews: 421,
    stock: 26,
    badge: "Best Seller",
    featured: true,
  },
  {
    id: "p09",
    slug: "lumen-mirrorless-camera",
    name: "Lumen Mirrorless Camera",
    tagline: "Pro photos, no pro bulk",
    description:
      "A 24 MP mirrorless camera with 4K video, in-body stabilization and a fast autofocus system. Includes a versatile 18–55 mm kit lens.",
    price: 899.0,
    category: "Photography",
    image: img("photo-1526170375885-4d8ecf77b99f"),
    rating: 4.9,
    reviews: 88,
    stock: 6,
    featured: true,
  },
  {
    id: "p10",
    slug: "skyhawk-4k-drone",
    name: "SkyHawk 4K Drone",
    tagline: "Cinema from the sky",
    description:
      "A foldable 4K drone with a 3-axis gimbal, 34-minute flight time and obstacle avoidance. Shoots stabilized 4K/60fps video and 48 MP photos.",
    price: 549.0,
    originalPrice: 649.0,
    category: "Photography",
    image: img("photo-1473968512647-3e447244af8f"),
    rating: 4.7,
    reviews: 132,
    stock: 9,
    badge: "Sale",
    featured: false,
  },
  {
    id: "p11",
    slug: "gamepad-pro-controller",
    name: "GamePad Pro Controller",
    tagline: "Win more, feel everything",
    description:
      "A pro wireless controller with Hall-effect sticks, adaptive triggers, back paddles and 40-hour battery life. Works with PC, console and mobile.",
    price: 79.99,
    category: "Gaming",
    image: img("photo-1606144042614-b2417e99c4e3"),
    rating: 4.8,
    reviews: 264,
    stock: 33,
    featured: false,
  },
  {
    id: "p12",
    slug: "slate-tablet-11",
    name: 'Slate Tablet 11"',
    tagline: "Work, draw and stream in one slab",
    description:
      "An 11-inch tablet with a 120 Hz display, stylus support and all-day battery. Great for notes, sketching, reading and streaming on the go.",
    price: 429.0,
    category: "Mobile",
    image: img("photo-1544244015-0df4b3ffc6b0"),
    rating: 4.6,
    reviews: 177,
    stock: 15,
    badge: "New",
    featured: false,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, limit);
}
