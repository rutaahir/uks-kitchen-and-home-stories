import hero0 from "@/assets/hero-0.webp.asset.json";
import hero1 from "@/assets/hero-1.webp.asset.json";
import hero2 from "@/assets/hero-2.webp.asset.json";
import hero3 from "@/assets/hero-3.webp.asset.json";
import hero4 from "@/assets/hero-4.webp.asset.json";
import leicht from "@/assets/leicht.webp.asset.json";
import keller from "@/assets/keller.webp.asset.json";
import novacucina from "@/assets/novacucina.webp.asset.json";
import traditional from "@/assets/traditional.webp.asset.json";
import wardrobe from "@/assets/wardrobe.webp.asset.json";
import kitchenContemporary from "@/assets/kitchen-contemporary.webp.asset.json";
import kitchenLuxury from "@/assets/kitchen-luxury.webp.asset.json";
import project1 from "@/assets/project-1.webp.asset.json";
import quooker from "@/assets/quooker-flex-round.webp.asset.json";
import bora from "@/assets/bora-professional.webp.asset.json";
import miele from "@/assets/miele-dgc7460.webp.asset.json";
import pageHero from "@/assets/page-hero.webp.asset.json";
import projectsHero from "@/assets/projects-hero.webp.asset.json";
import bedroomHero from "@/assets/bedroom-hero.webp.asset.json";
import dressingRoom from "@/assets/dressing-room.webp.asset.json";
import pMoorPark from "@/assets/p-moor-park.webp.asset.json";
import pRadlett from "@/assets/p-radlett.webp.asset.json";
import pBuryStreet from "@/assets/p-bury-street.webp.asset.json";
import pBeaumontRoad from "@/assets/p-beaumont-road.webp.asset.json";
import pGerrardsCross from "@/assets/p-gerrards-cross.webp.asset.json";
import pLaurelCorner from "@/assets/p-laurel-corner.webp.asset.json";
import pEdgarRoad from "@/assets/p-edgar-road.webp.asset.json";
import pCampRoad from "@/assets/p-camp-road.webp.asset.json";
import pStJamesWalk from "@/assets/p-st-james-walk.webp.asset.json";
import pCorinthianCourt from "@/assets/p-corinthian-court.webp.asset.json";
import pMaidenhead from "@/assets/p-maidenhead.webp.asset.json";
import pSigniaCourt from "@/assets/p-signia-court.webp.asset.json";
import pEastHorsley from "@/assets/p-east-horsley.webp.asset.json";
import pBurkesRoad from "@/assets/p-burkes-road.webp.asset.json";

export type Photo = { src: string; alt: string; width: number; height: number };

const photo = (src: string, alt: string, width: number, height: number): Photo => ({
  src,
  alt,
  width,
  height,
});

export const images = {
  pageHero: photo(pageHero.url, "UKS Interiors bespoke kitchen", 1920, 1200),
  projectsHero: photo(projectsHero.url, "Crafted luxury kitchen by UKS Interiors", 1200, 1196),
  bedroomHero: photo(bedroomHero.url, "Luxury bespoke bedroom by UKS Interiors", 1024, 1024),
  dressingRoom: photo(dressingRoom.url, "Bespoke dressing room by UKS Interiors", 1024, 1024),
  wardrobe: photo(wardrobe.url, "UKS bespoke wardrobe suite", 1360, 765),
};

export const heroSlides: Photo[] = [
  photo(hero0.url, "Luxury bespoke kitchen by UKS Interiors", 1024, 622),
  photo(hero1.url, "Bespoke kitchen with island by UKS Interiors", 1536, 891),
  photo(hero2.url, "Contemporary kitchen interior by UKS Interiors", 1600, 1066),
  photo(hero3.url, "Handcrafted kitchen detail by UKS Interiors", 1600, 1066),
  photo(hero4.url, "Open-plan kitchen by UKS Interiors", 1600, 1067),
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
    photo: photo(leicht.url, "Leicht kitchen", 1200, 800),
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
    photo: photo(keller.url, "Keller kitchen", 960, 900),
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
    photo: photo(novacucina.url, "Novacucina kitchen", 1600, 1067),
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
    photo: photo(traditional.url, "Bespoke traditional kitchen", 1920, 1166),
  },
];

export const offers = [
  {
    tag: "Exclusive Offer",
    title: "Complimentary Bora Extraction Upgrade",
    text: "Enjoy a complimentary extraction upgrade on selected German architectural kitchens when you book your design consultation this season.",
    cta: "Claim Offer",
    to: "/contact" as const,
    photo: photo(kitchenContemporary.url, "Contemporary kitchen with island", 1024, 1024),
  },
  {
    tag: "Seasonal Event",
    title: "Curated Appliance Package Savings",
    text: "Save on bundled Quooker boiling-water taps, Miele ovens, and Bora hobs with any full bespoke kitchen installation.",
    cta: "Explore Appliances",
    to: "/shop" as const,
    photo: photo(kitchenLuxury.url, "Luxury kitchen with marble splashback", 1024, 1024),
  },
];

export const appliances = [
  {
    brand: "Quooker",
    name: "Flex Round",
    text: "One tap for cold, hot and boiling water, with a pull-out hose for extra reach.",
    photo: photo(quooker.url, "Quooker Flex Round tap", 567, 567),
  },
  {
    brand: "Bora",
    name: "BORA Professional 3.0",
    text: "A cooktop extractor with a simple control knob that stays quiet at full power.",
    photo: photo(bora.url, "BORA Professional 3.0 cooktop extractor", 1200, 630),
  },
  {
    brand: "Miele",
    name: "DGC 7460 HC Pro",
    text: "A combination steam oven in stainless steel with a clear text display and sensor controls.",
    photo: photo(miele.url, "Miele DGC 7460 HC Pro combination steam oven", 1400, 1389),
  },
];

export const achievements = [
  {
    title: "Luxury Kitchen Design Excellence Award",
    text: "Honoured with national acclaim for architectural kitchen symmetry, bespoke joinery, and German engineering integration.",
    photo: photo(kitchenLuxury.url, "Award-winning luxury kitchen", 1024, 1024),
  },
  {
    title: "Master Craftsmanship in European Cabinetry",
    text: "Recognized for flawless installation standards, bespoke finishes, and decades of artisanal kitchen execution.",
    photo: photo(kitchenContemporary.url, "Contemporary European cabinetry", 1024, 1024),
  },
  {
    title: "Sustainable Architecture & Innovation Trophy",
    text: "Celebrated for eco-conscious materials, carbon-neutral manufacturing partners, and long-lasting residential durability.",
    photo: photo(project1.url, "Sustainable kitchen project", 1024, 1024),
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
): Project => ({ title, style, text, photo: photo(src, `${title} kitchen project`, width, height) });

export const projects: Project[] = [
  project("Moor Park, Rickmansworth", "Handleless", "A handleless black kitchen with a striking quartz worktop, LED lighting and a sleek drinks cabinet.", pMoorPark.url, 1900, 1188),
  project("Radlett, Hertfordshire", "Contemporary", "Narrow ash shaker doors, flat veneer panels and Espresso Oak accents in a modern family kitchen.", pRadlett.url, 1900, 1188),
  project("Bury Street, Ruislip", "Modern", "Hacienda black cabinetry set against premium marble worktops for bold contrast.", pBuryStreet.url, 1024, 683),
  project("Beaumont Road, Windsor", "Classic Shaker", "Slate blue in-frame shaker cabinetry paired with natural stone worktops.", pBeaumontRoad.url, 1900, 1188),
  project("Gerrards Cross", "Traditional", "Handpainted traditional cabinetry with a sweeping island at the heart of the room.", pGerrardsCross.url, 1900, 1188),
  project("Laurel Corner, High Park Avenue", "Contemporary", "Bookmatched marble, a waterfall island, brushed brass accents and integrated Siemens appliances.", pLaurelCorner.url, 1600, 1200),
  project("Edgar Road, West Drayton", "Modern", "Dark textured metallic cabinetry, bronze upper units and a statement island in gold-veined stone.", pEdgarRoad.url, 1600, 1200),
  project("Camp Road, Gerrards Cross", "Handleless", "A Calacatta marble waterfall island, bronze mirror splashbacks and a bespoke ceiling canopy.", pCampRoad.url, 1920, 1440),
  project("St James Walk, Iver", "Classic Shaker", "A grand in-frame kitchen with veined marble, a circular breakfast bar and a mantle cooking alcove.", pStJamesWalk.url, 1600, 1200),
  project("Corinthian Court, Ruislip", "Bespoke", "Colour-matched wraparound units, a feature island and Silestone worktops.", pCorinthianCourt.url, 1503, 940),
  project("Maidenhead, Berkshire", "Contemporary", "An open-plan kitchen in matte cabinetry with warm oak accents and pendant lighting.", pMaidenhead.url, 1900, 1188),
  project("Signia Court, Wembley", "Modern", "Graphite handleless cabinetry with integrated Siemens appliances and under-cabinet lighting.", pSigniaCourt.url, 1920, 1440),
  project("East Horsley, Leatherhead", "Keller", "A Keller kitchen in natural oak with a Bora hob extractor and a generous breakfast island.", pEastHorsley.url, 1920, 1200),
  project("Burkes Road, Beaconsfield", "Leicht", "A Leicht Bahia kitchen in white with Silestone worktops and Siemens StudioLine appliances.", pBurkesRoad.url, 1920, 1440),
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
  hours: ["Monday – Friday: 10:00am – 06:00pm", "Saturday: 10:00am – 04:00pm", "Sunday & Holidays: Closed"],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/uks.interiors" },
    { label: "Facebook", href: "https://facebook.com/uksinteriors" },
  ],
};
