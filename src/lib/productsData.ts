export interface ProductSpec {
  weight?: string;
  material?: string;
  fit?: string;
  origin?: string;
  details?: string[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collection: string;
  category: "hoodies" | "t-shirts" | "outerwear" | "pants" | "accessories";
  price: number;
  originalPrice?: number;
  description: string;
  quote: string;
  specs: ProductSpec;
  sizes: string[];
  mainImage: string;
  secondaryImage?: string;
  gallery: string[];
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  limitedEditionNumber?: string;
}

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "prod-001",
    slug: "no-signal-hoodie",
    name: "NO SIGNAL HOODIE",
    subtitle: "HEAVYWEIGHT OVERSIZED PULLOVER",
    collection: "WINTER 001 — AFTER DARK",
    category: "hoodies",
    price: 185,
    description: "Constructed from ultra-heavyweight 520GSM Japanese French Terry. Designed with drop shoulders, an unlined double-layer hood that maintains its architectural structure, and a discreet inner key pocket for midnight urban navigation.",
    quote: "MADE FOR THE HOURS WHEN THE CITY STOPS WATCHING.",
    specs: {
      weight: "520 GSM Heavyweight French Terry",
      material: "100% Organic Combed Cotton",
      fit: "Oversized Boxy Silhouette",
      origin: "Crafted in Portugal",
      details: [
        "High-density tonal A-NOCHD embroidery on chest",
        "Discreet concealed zippered stash pocket in side seam",
        "Double-layer structured hood without drawstrings",
        "Ribbed cuffs and hem with high elastic memory",
        "Pre-shrunk and vintage dark garment dyed"
      ]
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    mainImage: "/images/products/no-signal-hoodie.jpg",
    secondaryImage: "https://images.pexels.com/photos/16168515/pexels-photo-16168515.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "/images/products/no-signal-hoodie.jpg",
      "https://images.pexels.com/photos/16168515/pexels-photo-16168515.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/14991301/pexels-photo-14991301.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    inStock: true,
    stockCount: 42,
    featured: true,
    limitedEditionNumber: "042 / 100"
  },
  {
    id: "prod-002",
    slug: "night-walker-trench",
    name: "NIGHT WALKER TECHNICAL TRENCH",
    subtitle: "3-LAYER WATERPROOF STORM COAT",
    collection: "WINTER 001 — AFTER DARK",
    category: "outerwear",
    price: 340,
    description: "An architectural shield against midnight rainfall and urban cold. Built with a 3-layer waterproof ripstop membrane, German Fidlock magnetic chest closures, and internal modular shoulder carry straps when transitioning indoors.",
    quote: "ENGINEERED IN SILENCE FOR NOCTURNAL MOVEMENT.",
    specs: {
      weight: "3-Layer Technical Waterproof Ripstop",
      material: "100% Recycled Nylon Shell + PTFE Membrane",
      fit: "Relaxed Tailored Trench",
      origin: "Engineered in Berlin",
      details: [
        "Fidlock V-Buckle magnetic quick release fasteners",
        "Fully taped waterproof interior seams (20,000mm rating)",
        "Internal removable tactical carry harness",
        "High storm collar with magnetic chin guard",
        "Matte dark charcoal black hardware"
      ]
    },
    sizes: ["S", "M", "L", "XL"],
    mainImage: "/images/products/night-walker-coat.jpg",
    secondaryImage: "https://images.pexels.com/photos/19225019/pexels-photo-19225019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "/images/products/night-walker-coat.jpg",
      "https://images.pexels.com/photos/19225019/pexels-photo-19225019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/16168412/pexels-photo-16168412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    inStock: true,
    stockCount: 18,
    featured: true,
    limitedEditionNumber: "018 / 050"
  },
  {
    id: "prod-003",
    slug: "constantine-cargo",
    name: "CONSTANTINE TACTICAL CARGO",
    subtitle: "HEAVYWEIGHT UTILITY TROUSERS",
    collection: "WINTER 001 — AFTER DARK",
    category: "pants",
    price: 210,
    description: "Inspired by the narrow stone stairways and night alleys of Constantine. Crafted from 380GSM rigid cotton twill with articulated knee darts, 8 multi-depth utility pockets, and adjustable ankle cinch locks.",
    quote: "IDENTITIES DISSOLVE INTO CONCRETE AND SHADOWS.",
    specs: {
      weight: "380 GSM Rigid Cotton Canvas Twill",
      material: "100% Heavy Cotton",
      fit: "Relaxed Tapered Silhouette",
      origin: "Crafted in Portugal",
      details: [
        "8 ergonomically angled storage pockets with YKK zippers",
        "Articulated double knee panels for fluid movement",
        "Hidden drawstring ankle cinches for boot stacking",
        "Custom matte black D-ring waist hardware",
        "Garment acid-washed for dark stone patina"
      ]
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    mainImage: "/images/products/constantine-cargo.jpg",
    secondaryImage: "https://images.pexels.com/photos/33562235/pexels-photo-33562235.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "/images/products/constantine-cargo.jpg",
      "https://images.pexels.com/photos/33562235/pexels-photo-33562235.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    inStock: true,
    stockCount: 29,
    featured: true,
    limitedEditionNumber: "029 / 080"
  },
  {
    id: "prod-004",
    slug: "shadow-protocol-tee",
    name: "SHADOW PROTOCOL OVERSIZED TEE",
    subtitle: "300GSM VINTAGE WASH HEAVY TEE",
    collection: "WINTER 001 — AFTER DARK",
    category: "t-shirts",
    price: 95,
    description: "A substantial, impenetrable heavy cotton tee designed to hold its square shape. Features raw-cut collar seam details and high-density tonal rubberized graphics across the spine.",
    quote: "NO SIGNAL. NO IDENTITY. WE STAY AWAKE.",
    specs: {
      weight: "300 GSM Heavyweight Jersey",
      material: "100% Combed Ring-Spun Cotton",
      fit: "Ultra Boxy Drop Shoulder",
      origin: "Made in Portugal",
      details: [
        "High-density matte black spine print reading AFTER DARK",
        "Coordinates 36.3650° N, 6.6147° E micro-stamped on cuff",
        "Thick 1.25 inch bound crewneck collar",
        "Distressed vintage enzyme dark charcoal wash",
        "Seamless side construction"
      ]
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    mainImage: "/images/products/shadow-tee.jpg",
    secondaryImage: "https://images.pexels.com/photos/19177688/pexels-photo-19177688.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "/images/products/shadow-tee.jpg",
      "https://images.pexels.com/photos/19177688/pexels-photo-19177688.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    inStock: true,
    stockCount: 64,
    featured: true,
    limitedEditionNumber: "064 / 150"
  },
  {
    id: "prod-005",
    slug: "no-identity-balaclava",
    name: "NO IDENTITY MERINO MASK",
    subtitle: "CONVERTIBLE KNIT BALACLAVA",
    collection: "WINTER 001 — AFTER DARK",
    category: "accessories",
    price: 65,
    description: "Spun from 100% extra-fine Australian Merino wool. Can be worn as a full face mask in harsh night winds or folded up into a classic ribbed beanie.",
    quote: "FACES DISAPPEAR INTO SHADOWS.",
    specs: {
      weight: "Ribbed Heavyweight Knit",
      material: "100% Extra-fine Merino Wool",
      fit: "One Size Fits Most (Adaptive Stretch)",
      origin: "Knit in Italy",
      details: [
        "Seamless 3D knit construction for maximum comfort",
        "Convertible architecture: Balaclava / Neck Gaiter / Beanie",
        "Breathable mesh knit over nose and mouth zone",
        "Engraved stainless steel A-NOCHD logo plate"
      ]
    },
    sizes: ["ONE SIZE"],
    mainImage: "/images/products/no-identity-mask.jpg",
    secondaryImage: "https://images.pexels.com/photos/16168506/pexels-photo-16168506.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "/images/products/no-identity-mask.jpg",
      "https://images.pexels.com/photos/16168506/pexels-photo-16168506.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
    ],
    inStock: true,
    stockCount: 35,
    featured: true,
    limitedEditionNumber: "035 / 100"
  },
  {
    id: "prod-006",
    slug: "after-dark-zip-hoodie",
    name: "AFTER DARK FULL-ZIP HOODIE",
    subtitle: "500GSM BRUSHED FLEECE ZIPPER",
    collection: "WINTER 001 — AFTER DARK",
    category: "hoodies",
    price: 195,
    description: "Full-zip hoodie featuring a heavy two-way gunmetal YKK zipper that extends to the tip of the oversized collar. Deep plush interior brushed fleece keeps heat insulated during late night shifts.",
    quote: "THE CITY SLEEPS. WE MOVE IN SILENCE.",
    specs: {
      weight: "500 GSM Brushed Fleece",
      material: "80% Cotton, 20% Polyester",
      fit: "Heavy Oversized Fit",
      origin: "Crafted in Portugal",
      details: [
        "Custom two-way gunmetal YKK zipper",
        "Extended hood brim for rain and light protection",
        "Deep side welt hand warmer pockets",
        "Laser-etched silicone sleeve patch"
      ]
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    mainImage: "https://images.pexels.com/photos/19887010/pexels-photo-19887010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    secondaryImage: "/images/products/no-signal-hoodie.jpg",
    gallery: [
      "https://images.pexels.com/photos/19887010/pexels-photo-19887010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "/images/products/no-signal-hoodie.jpg"
    ],
    inStock: true,
    stockCount: 22,
    featured: false,
    limitedEditionNumber: "022 / 075"
  },
  {
    id: "prod-007",
    slug: "dark-architecture-puffer",
    name: "DARK ARCHITECTURE DOWN PUFFER",
    subtitle: "700-FILL GOOSE DOWN JACKET",
    collection: "WINTER 001 — AFTER DARK",
    category: "outerwear",
    price: 380,
    description: "Maximum thermal warmth without unnecessary weight. Encased in a matte water-repellent micro-ripstop shell with custom internal harness and storm throat latch.",
    quote: "THE COLD CITY AIR HAS NO VOICE.",
    specs: {
      weight: "700-Fill Power Goose Down",
      material: "Matte Technical Nylon + RDS Certified Down",
      fit: "Boxy Puffer Cut",
      origin: "Engineered in Japan",
      details: [
        "Responsible Down Standard 90/10 goose down ratio",
        "Concealed throat latch with magnetic snap",
        "Fleece-lined thermal hand warmer pockets",
        "Interior zippered tech pouch"
      ]
    },
    sizes: ["M", "L", "XL"],
    mainImage: "https://images.pexels.com/photos/19225019/pexels-photo-19225019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    secondaryImage: "/images/products/night-walker-coat.jpg",
    gallery: [
      "https://images.pexels.com/photos/19225019/pexels-photo-19225019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "/images/products/night-walker-coat.jpg"
    ],
    inStock: true,
    stockCount: 12,
    featured: false,
    limitedEditionNumber: "012 / 040"
  },
  {
    id: "prod-008",
    slug: "void-longsleeve",
    name: "VOID GRAPHIC LONGSLEEVE",
    subtitle: "280GSM HEAVY JERSEY TEE",
    collection: "WINTER 001 — AFTER DARK",
    category: "t-shirts",
    price: 115,
    description: "Subtle sleeve coordinates (36.3650° N, 6.6147° E) stamped in matte high-build silicone. Cut with relaxed armholes and ribbed storm cuffs.",
    quote: "WHEN LIGHT FADES, STRUCTURE EMERGES.",
    specs: {
      weight: "280 GSM Heavy Jersey",
      material: "100% Organic Combed Cotton",
      fit: "Relaxed Boxy Fit",
      origin: "Made in Portugal",
      details: [
        "Tactile silicone sleeve coordinates print",
        "Micro-embroidered A-NOCHD neck emblem",
        "Reinforced twin needle stitching",
        "Pre-shrunk dark slate wash"
      ]
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    mainImage: "https://images.pexels.com/photos/14991298/pexels-photo-14991298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    secondaryImage: "/images/products/shadow-tee.jpg",
    gallery: [
      "https://images.pexels.com/photos/14991298/pexels-photo-14991298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "/images/products/shadow-tee.jpg"
    ],
    inStock: true,
    stockCount: 45,
    featured: false,
    limitedEditionNumber: "045 / 100"
  }
];
