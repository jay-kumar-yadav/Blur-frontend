export const navLinks = {
  shop: [
    { label: "New Arrivals", href: "#new-arrivals" },
    { label: "Bestsellers", href: "#bestsellers" },
    { label: "Spring Summer", href: "#ss26" },
    { label: "Shop All", href: "#shop-all" },
  ],
  clothing: [
    "All",
    "T-Shirts",
    "Hoodies",
    "Sweatshirts",
    "Pants",
    "Outerwear",
    "Denim",
    "Shorts",
  ],
  collections: [
    "Owners Club",
    "Initial",
    "Studio Line",
    "SS26",
    "Winter '25",
    "Exclusives",
  ],
};

export const heroes = [
  {
    id: "summer-capsule",
    status: "Coming Soon",
    title: "Summer Capsule '26",
    countdown: true,
    countdownTarget: "2026-06-01T00:00:00",
    image: "/images/hero-capsule.jpg",
    retro: true,
    cta: { label: "Learn More", href: "#summer-capsule" },
  },
  {
    id: "owners-club",
    status: "Now Live",
    title: "Owners Club SS26",
    image: "/images/hero-owners-club.jpg",
    ctas: [
      { label: "Shop Mens", href: "#owners-club" },
      { label: "Shop Womens", href: "#owners-club" },
    ],
  },
];

export const productSections = [
  {
    id: "owners-club",
    eyebrow: "Now Live",
    title: "Owners Club SS26",
    shopAllLabel: "Shop All Owners Club",
    compact: true,
    products: [
      {
        id: 1,
        name: "Blur Owners Club Zip Hoodie",
        color: "Chalk",
        colors: 4,
        price: 189,
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
        imageHover:
          "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      },
      {
        id: 2,
        name: "Blur Owners Club Hoodie",
        color: "Jet Black",
        colors: 6,
        price: 175,
        image:
          "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
        imageHover:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
      },
      {
        id: 3,
        name: "Blur Owners Club Sweatpant",
        color: "Sienna",
        colors: 5,
        price: 152,
        image:
          "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      },
      {
        id: 4,
        name: "Blur Owners Club Sweater",
        color: "Sky Blue",
        colors: 4,
        price: 152,
        image:
          "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
    ],
  },
  {
    id: "collab",
    eyebrow: "Discover",
    title: "Blur X Studio Collab",
    shopAllLabel: "Discover New Arrivals",
    hero: {
      id: "collab",
      status: "Discover",
      title: "Blur X Studio Collab",
      image: "/images/hero-studio-collab.jpg",
      imagePosition: "center 35%",
      ctas: [{ label: "New Arrivals", href: "#collab" }],
    },
    products: [
      {
        id: 5,
        name: "Blur X Studio Hoodie",
        color: "Cream Marl",
        colors: 4,
        price: 235,
        badge: "New",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"],
      },
      {
        id: 6,
        name: "Blur X Studio T-Shirt",
        color: "Vintage Grey",
        colors: 4,
        price: 145,
        image:
          "https://images.unsplash.com/photo-1583743814966-6a1737f2a0f8?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
      },
      {
        id: 7,
        name: "Blur Shield Hoodie",
        color: "Stained Black",
        colors: 4,
        price: 235,
        image:
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: 8,
        name: "Blur X Studio Cap",
        color: "Antique White",
        colors: 3,
        price: 98,
        image:
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
        sizes: ["One Size"],
      },
    ],
  },
  {
    id: "ss26",
    eyebrow: "Shop Now",
    title: "Spring Summer '26",
    subtitle: "Dream On",
    shopAllLabel: "Shop SS26",
    products: [
      {
        id: 9,
        name: "Dream On Tour T-Shirt",
        color: "Washed Ecru",
        colors: 2,
        price: 145,
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      },
      {
        id: 10,
        name: "Dream On Tour Hoodie",
        color: "Sun Fade Grey",
        colors: 1,
        price: 235,
        badge: "New Arrival",
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: 11,
        name: "Knitted Boucle Polo",
        color: "Jet Black",
        colors: 2,
        price: 228,
        badge: "Restocked",
        image:
          "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: 12,
        name: "Heritage Denim",
        color: "Heritage Blue",
        colors: 6,
        price: 215,
        image:
          "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
        sizes: ["28", "30", "32", "34", "36"],
      },
    ],
  },
  {
    id: "active",
    eyebrow: "Built For Movement",
    title: "Blur Active New Arrivals",
    shopAllLabel: "Shop Active",
    products: [
      {
        id: 13,
        name: "Blur On A Mission T-Shirt",
        color: "Jet Black",
        colors: 1,
        price: 88,
        image:
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
      },
      {
        id: 14,
        name: "Blur Numbers T-Shirt",
        color: "Jet Black",
        colors: 3,
        price: 88,
        image:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: 15,
        name: "Blur Hybrid T-Shirt",
        color: "Black Fade",
        colors: 3,
        price: 98,
        image:
          "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"],
      },
      {
        id: 16,
        name: "Blur Cargo Half Tight",
        color: "Jet Black",
        colors: 2,
        price: 82,
        image:
          "https://images.unsplash.com/photo-1518611012114-69672aa19983?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
    ],
  },
  {
    id: "initial",
    eyebrow: "Made for Everyday",
    title: "Discover Initial",
    shopAllLabel: "Shop Initial",
    products: [
      {
        id: 17,
        name: "Initial Oversized T-Shirt",
        color: "Flat White",
        colors: 9,
        price: 75,
        badge: "Restocked",
        image:
          "https://images.unsplash.com/photo-1583743814966-6a1737f2a0f8?w=800&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
      },
      {
        id: 18,
        name: "Initial Sweatpant",
        color: "Ice Grey Marl",
        colors: 2,
        price: 105,
        image:
          "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
      {
        id: 19,
        name: "Initial Cap",
        color: "Midnight Navy",
        colors: 2,
        price: 45,
        image:
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
        sizes: ["One Size"],
      },
      {
        id: 20,
        name: "Initial Boxy T-Shirt",
        color: "Canary Yellow",
        colors: 8,
        price: 75,
        image:
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
        sizes: ["S", "M", "L", "XL"],
      },
    ],
  },
];

export const exploreCollections = [
  {
    id: "arc",
    title: "ARC-4",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
  },
  {
    id: "prestige",
    title: "Prestige 2.0",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
  },
  {
    id: "ss26",
    title: "SS26",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  },
  {
    id: "active",
    title: "Blur Active",
    image:
      "https://images.unsplash.com/photo-1518611012114-69672aa19983?w=800&q=80",
  },
];

export const footerLinks = {
  clientServices: [
    "Live Chat",
    "Support Hub",
    "Track Order",
    "Make a Return",
    "Stockists",
  ],
  company: ["About", "Careers", "Reviews", "Shipping", "Returns"],
  social: ["Instagram", "Facebook", "TikTok", "YouTube", "X"],
};
