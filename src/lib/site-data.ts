export type Photo = { src: string; alt: string; width: number; height: number };

const photo = (src: string, alt: string, width: number, height: number): Photo => ({
  src,
  alt,
  width,
  height,
});

export const images = {
  pageHero: photo("/images/page-hero.webp", "UKS Interiors bespoke kitchen", 1920, 1200),
  projectsHero: photo(
    "/images/projects-hero.webp",
    "Crafted luxury kitchen by UKS Interiors",
    1200,
    1196,
  ),
  bedroomHero: photo(
    "/images/bedroom-hero.webp",
    "Luxury bespoke bedroom by UKS Interiors",
    1024,
    1024,
  ),
  dressingRoom: photo(
    "/images/dressing-room.webp",
    "Bespoke dressing room by UKS Interiors",
    1024,
    1024,
  ),
  wardrobe: photo("/images/wardrobe.webp", "UKS bespoke wardrobe suite", 1360, 765),
};

export const heroSlides: Photo[] = [
  photo("/images/hero-0.jpeg", "Luxury bespoke kitchen by UKS Interiors", 1600, 1066),
  photo("/images/hero-.jpeg", "Bespoke kitchen interior by UKS Interiors", 1600, 1066),
  photo("/images/hero-1.webp", "Bespoke kitchen with island by UKS Interiors", 1536, 891),
  photo("/images/hero-2.webp", "Contemporary kitchen interior by UKS Interiors", 1600, 1066),
  photo("/images/hero-3.webp", "Handcrafted kitchen detail by UKS Interiors", 1600, 1066),
  photo("/images/hero-4.webp", "Open-plan kitchen by UKS Interiors", 1600, 1067),
];

export type KitchenBrand = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  origin: string;
  summary: string;
  detail: string;
  photo: Photo;
};

export const kitchenBrands: KitchenBrand[] = [
  {
    slug: "leicht",
    name: "Leicht Kitchens",
    short: "Leicht",
    eyebrow: "Architectural Precision",
    origin: "Germany",
    summary:
      "Premium German kitchens featuring seamless handleless symmetry and matte lacquer cabinetry finishes.",
    detail:
      "Leicht kitchens are conceived and engineered in Germany, pairing a modern architectural look with everyday practicality. Each layout is planned around the proportions of your home.",
    photo: photo("/images/leicht.webp", "Leicht kitchen", 1200, 800),
  },
  {
    slug: "keller",
    name: "Keller Kitchens",
    short: "Keller",
    eyebrow: "Vibrant Harmony",
    origin: "The Netherlands",
    summary:
      "Exquisite Dutch designs focusing on natural wood textures, custom color matching, and organic warmth.",
    detail:
      "Keller brings a calm, minimalist Dutch approach: sustainable materials, warm contemporary finishes and almost limitless colour choices.",
    photo: photo("/images/keller.webp", "Keller kitchen", 960, 900),
  },
  {
    slug: "novacucina",
    name: "Novacucina Kitchens",
    short: "Novacucina",
    eyebrow: "Italian Elegance",
    origin: "Italy",
    summary:
      "Contemporary Italian spaces combining modular versatility with refined material pairings.",
    detail:
      "Novacucina is high-end Italian kitchen design: confident shapes, rich textures and tailored details that give every room a sense of occasion.",
    photo: photo("/images/novacucina.webp", "Novacucina kitchen", 1600, 1067),
  },
  {
    slug: "bespoke-traditional",
    name: "Bespoke Traditional",
    short: "Bespoke Traditional",
    eyebrow: "British Craftsmanship",
    origin: "United Kingdom",
    summary:
      "Timeless British kitchens featuring in-frame cabinetry, handcrafted details, and bespoke painted finishes.",
    detail:
      "Our traditional kitchens are built the British way: handcrafted in-frame cabinetry, classic proportions and painted finishes chosen to suit your home.",
    photo: photo("/images/traditional.webp", "Bespoke traditional kitchen", 1920, 1166),
  },
];

export const offers = [
  {
    tag: "Exclusive Offer",
    title: "Complimentary Bora Extraction Upgrade",
    text: "Enjoy a complimentary extraction upgrade on selected German architectural kitchens when you book your design consultation this season.",
    cta: "Claim Offer",
    to: "/contact" as const,
    photo: photo(
      "/images/kitchen-contemporary.webp",
      "Contemporary kitchen with island",
      1024,
      1024,
    ),
  },
  {
    tag: "Seasonal Event",
    title: "Curated Appliance Package Savings",
    text: "Save on bundled Quooker boiling-water taps, Miele ovens, and Bora hobs with any full bespoke kitchen installation.",
    cta: "Explore Appliances",
    to: "/shop" as const,
    photo: photo(
      "/images/kitchen-luxury.webp",
      "Luxury kitchen with marble splashback",
      1024,
      1024,
    ),
  },
];

export const appliances = [
  {
    brand: "Quooker",
    name: "Flex Round",
    text: "One tap for cold, hot and boiling water, with a pull-out hose for extra reach.",
    photo: photo("/images/quooker-flex-round.webp", "Quooker Flex Round tap", 567, 567),
  },
  {
    brand: "Bora",
    name: "BORA Professional 3.0",
    text: "A cooktop extractor with a simple control knob that stays quiet at full power.",
    photo: photo(
      "/images/bora-professional.webp",
      "BORA Professional 3.0 cooktop extractor",
      1200,
      630,
    ),
  },
  {
    brand: "Miele",
    name: "DGC 7460 HC Pro",
    text: "A combination steam oven in stainless steel with a clear text display and sensor controls.",
    photo: photo(
      "/images/miele-dgc7460.webp",
      "Miele DGC 7460 HC Pro combination steam oven",
      1400,
      1389,
    ),
  },
];

export const achievements = [
  {
    title: "Luxury Kitchen Design Excellence Award",
    text: "Honoured with national acclaim for architectural kitchen symmetry, bespoke joinery, and German engineering integration.",
    photo: photo("/images/kitchen-luxury.webp", "Award-winning luxury kitchen", 1024, 1024),
  },
  {
    title: "Master Craftsmanship in European Cabinetry",
    text: "Recognized for flawless installation standards, bespoke finishes, and decades of artisanal kitchen execution.",
    photo: photo(
      "/images/kitchen-contemporary.webp",
      "Contemporary European cabinetry",
      1024,
      1024,
    ),
  },
  {
    title: "Sustainable Architecture & Innovation Trophy",
    text: "Celebrated for eco-conscious materials, carbon-neutral manufacturing partners, and long-lasting residential durability.",
    photo: photo("/images/project-1.webp", "Sustainable kitchen project", 1024, 1024),
  },
];

export const testimonials = [
  {
    quote:
      "Absolutely delighted with the friendly service. The team was professional and attentive. Highly recommend",
    author: "John",
  },
  {
    quote:
      "Thrilled with our bespoke kitchen! The quality and craftsmanship exceeded my expectations. Great value for money.",
    author: "Emma",
  },
];

export type Project = { title: string; style: string; text: string; photo: Photo };

const project = (
  title: string,
  style: string,
  text: string,
  src: string,
  width: number,
  height: number,
): Project => ({
  title,
  style,
  text,
  photo: photo(src, `${title} kitchen project`, width, height),
});

export const projects: Project[] = [
  project(
    "Moor Park, Rickmansworth",
    "Handleless",
    "A handleless black kitchen with a striking quartz worktop, LED lighting and a sleek drinks cabinet.",
    "/images/p-moor-park.webp",
    1900,
    1188,
  ),
  project(
    "Radlett, Hertfordshire",
    "Contemporary",
    "Narrow ash shaker doors, flat veneer panels and Espresso Oak accents in a modern family kitchen.",
    "/images/p-radlett.webp",
    1900,
    1188,
  ),
  project(
    "Bury Street, Ruislip",
    "Modern",
    "Hacienda black cabinetry set against premium marble worktops for bold contrast.",
    "/images/p-bury-street.webp",
    1024,
    683,
  ),
  project(
    "Beaumont Road, Windsor",
    "Classic Shaker",
    "Slate blue in-frame shaker cabinetry paired with natural stone worktops.",
    "/images/p-beaumont-road.webp",
    1900,
    1188,
  ),
  project(
    "Gerrards Cross",
    "Traditional",
    "Handpainted traditional cabinetry with a sweeping island at the heart of the room.",
    "/images/p-gerrards-cross.webp",
    1900,
    1188,
  ),
  project(
    "Laurel Corner, High Park Avenue",
    "Contemporary",
    "Bookmatched marble, a waterfall island, brushed brass accents and integrated Siemens appliances.",
    "/images/p-laurel-corner.webp",
    1600,
    1200,
  ),
  project(
    "Edgar Road, West Drayton",
    "Modern",
    "Dark textured metallic cabinetry, bronze upper units and a statement island in gold-veined stone.",
    "/images/p-edgar-road.webp",
    1600,
    1200,
  ),
  project(
    "Camp Road, Gerrards Cross",
    "Handleless",
    "A Calacatta marble waterfall island, bronze mirror splashbacks and a bespoke ceiling canopy.",
    "/images/p-camp-road.webp",
    1920,
    1440,
  ),
  project(
    "St James Walk, Iver",
    "Classic Shaker",
    "A grand in-frame kitchen with veined marble, a circular breakfast bar and a mantle cooking alcove.",
    "/images/p-st-james-walk.webp",
    1600,
    1200,
  ),
  project(
    "Corinthian Court, Ruislip",
    "Bespoke",
    "Colour-matched wraparound units, a feature island and Silestone worktops.",
    "/images/p-corinthian-court.webp",
    1503,
    940,
  ),
  project(
    "Maidenhead, Berkshire",
    "Contemporary",
    "An open-plan kitchen in matte cabinetry with warm oak accents and pendant lighting.",
    "/images/p-maidenhead.webp",
    1900,
    1188,
  ),
  project(
    "Signia Court, Wembley",
    "Modern",
    "Graphite handleless cabinetry with integrated Siemens appliances and under-cabinet lighting.",
    "/images/p-signia-court.webp",
    1920,
    1440,
  ),
  project(
    "East Horsley, Leatherhead",
    "Keller",
    "A Keller kitchen in natural oak with a Bora hob extractor and a generous breakfast island.",
    "/images/p-east-horsley.webp",
    1920,
    1200,
  ),
  project(
    "Burkes Road, Beaconsfield",
    "Leicht",
    "A Leicht Bahia kitchen in white with Silestone worktops and Siemens StudioLine appliances.",
    "/images/p-burkes-road.webp",
    1920,
    1440,
  ),
];

export const contact = {
  street: "32 Victoria Road",
  town: "Ruislip, United Kingdom, HA4 0AB",
  mapUrl: "https://maps.google.com/?q=UKS+Interiors+32+Victoria+Road+Ruislip+HA4+0AB",
  phones: [
    { label: "01895 347277", href: "tel:+441895347277" },
    { label: "07544 381311", href: "tel:+447544381311" },
  ],
  email: "hello@uks-interiors.com",
  hours: [
    "Monday – Friday: 10:00am – 06:00pm",
    "Saturday: 10:00am – 04:00pm",
    "Sunday & Holidays: Closed",
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/uks.interiors" },
    { label: "Facebook", href: "https://facebook.com/uksinteriors" },
  ],
};
