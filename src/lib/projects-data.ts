export type ProjectHeroSlide = {
  id: number;
  tag: string;
  title: string;
  desc: string;
  src: string;
  badge: string;
  layout: "image-left" | "image-right";
};

export type LiveProject = {
  id: number;
  name: string;
  slug: string;
  description: string;
  img: string;
  style: string;
  gallery?: string[];
};

export const projectHeroSlides: ProjectHeroSlide[] = [
  {
    id: 1,
    tag: "OUR RECENT WORK",
    title: "Crafted Luxury Spaces & Architectural Interiors",
    desc: "We specialise in transforming kitchens, bedrooms, bathrooms, and bespoke media walls into stunning, functional spaces that reflect your unique lifestyle. Every project showcases our commitment to craftsmanship and fine detail.",
    src: "/images/projects/projects-hero-1.jpg",
    badge: "LUXURY KITCHENS",
    layout: "image-left",
  },
  {
    id: 2,
    tag: "BESPOKE CRAFTSMANSHIP",
    title: "Precision Engineering & Timeless British Elegance",
    desc: "Collaborating with world-leading brands like LEICHT, Keller, Novamobili, Miele, Bora, and Quooker, UKS Interiors creates seamless living environments tailored down to the finest millimetre across Henley, Beaconsfield, Windsor, and London.",
    src: "/images/projects/projects-hero-2.jpg",
    badge: "CUSTOM STORAGE",
    layout: "image-right",
  },
];

export const liveProjects: LiveProject[] = [
  {
    id: 1,
    name: "Moor Park, Rickmansworth",
    slug: "moor-park",
    description:
      "A luxurious handleless black kitchen featuring a striking quartz work surface, LED lighting, and a sleek drinks cabinet, blending modern elegance with bold, functional design.",
    img: "/images/projects/bury-street.jpg",
    style: "Handleless",
  },
  {
    id: 2,
    name: "Radlett, Hertfordshire",
    slug: "radlett",
    description:
      "A modern kitchen with narrow ash shaker doors, flat veneer panels, and Espresso Oak accents, combining timeless elegance with sleek, contemporary style.",
    img: "/images/projects/radlett-1.jpg",
    style: "Contemporary",
  },
  {
    id: 3,
    name: "Bury Street, Ruislip",
    slug: "bury-street",
    description:
      "A stunning dark kitchen installation with hacienda black cabinetry and premium marble worktops, delivering striking contrast and refined sophistication.",
    img: "/images/projects/gerrards-cross.jpg",
    style: "Modern",
  },
  {
    id: 4,
    name: "Beaumont Road, Windsor",
    slug: "beaumont-road",
    description:
      "Elegant shaker cabinetry finished in slate blue with classic in-frame styling, paired with natural stone worktops for a timeless, bespoke look.",
    img: "/images/projects/orchid-court.jpg",
    style: "Classic Shaker",
  },
  {
    id: 5,
    name: "Gerrards Cross",
    slug: "gerrards-cross",
    description:
      "A beautifully crafted traditional kitchen with handpainted cabinetry, intricate detailing, and a sweeping island unit that anchors this elegant family space.",
    img: "/images/projects/corinthian-court.jpg",
    style: "Traditional",
  },
  {
    id: 6,
    name: "Laurel Corner, High Park Avenue",
    slug: "laurel-corner",
    description:
      "A luxurious contemporary kitchen featuring dramatic bookmatched marble surfaces, a statement waterfall island with integrated wine preservation, brushed brass accents, and seamlessly integrated Siemens appliances.",
    img: "/images/projects/laurel-corner.jpg",
    style: "Contemporary",
    gallery: [
      "/images/projects/laurel-corner.jpg",
      "/images/projects/laurel-corner-2.jpg",
      "/images/projects/laurel-corner-3.jpg",
      "/images/projects/laurel-corner-4.jpg",
      "/images/projects/laurel-corner-5.jpg",
      "/images/projects/laurel-corner-6.jpg",
      "/images/projects/laurel-corner-7.jpg",
      "/images/projects/laurel-corner-8.jpg",
      "/images/projects/laurel-corner-9.jpg",
    ],
  },
  {
    id: 7,
    name: "Edgar Road, West Drayton",
    slug: "edgar-road",
    description:
      "A bold and dramatic modern kitchen showcasing dark textured metallic cabinetry, bronze upper accent units, warm integrated LED lighting, and an expansive statement island with striking gold-veined stone surfaces.",
    img: "/images/projects/edgar-road.jpg",
    style: "Modern",
    gallery: [
      "/images/projects/edgar-road.jpg",
      "/images/projects/uks-edgar-road-2.jpg",
      "/images/projects/uks-edgar-road-3.jpg",
      "/images/projects/uks-edgar-road-4.jpg",
    ],
  },
  {
    id: 8,
    name: "Camp Road, Gerrards Cross",
    slug: "camp-road",
    description:
      "A sophisticated handleless kitchen featuring a sweeping Calacatta marble waterfall island, striking bronze mirror splashbacks, bespoke ceiling canopy with ambient pendant lighting, and brushed brass accent channels.",
    img: "/images/projects/camp-road.jpg",
    style: "Handleless",
    gallery: [
      "/images/projects/camp-road.jpg",
      "/images/projects/uks-camp-road-2.jpg",
      "/images/projects/uks-camp-road-3.jpg",
      "/images/projects/uks-camp-road-4.jpg",
      "/images/projects/uks-camp-road-5.jpg",
      "/images/projects/uks-camp-road-6.jpg",
    ],
  },
  {
    id: 9,
    name: "St James Walk, Iver",
    slug: "st-james-walk",
    description:
      "A grand bespoke classic in-frame kitchen featuring dramatic veined marble surfaces, an expansive statement island with circular breakfast bar, an inglenook mantle cooking alcove, and an exquisite crystal chandelier centerpiece.",
    img: "/images/projects/st-james-walk.jpg",
    style: "Classic Shaker",
    gallery: [
      "/images/projects/st-james-walk.jpg",
      "/images/projects/uks-st-james-walk-2.jpg",
      "/images/projects/uks-st-james-walk-3.jpg",
      "/images/projects/uks-st-james-walk-4.jpg",
      "/images/projects/uks-st-james-walk-5.jpg",
      "/images/projects/uks-st-james-walk-6.jpg",
      "/images/projects/uks-st-james-walk-7.jpg",
      "/images/projects/uks-st-james-walk-8.jpg",
      "/images/projects/uks-st-james-walk-9.jpg",
      "/images/projects/uks-st-james-walk-10.jpg",
      "/images/projects/uks-st-james-walk-11.jpg",
    ],
  },
  {
    id: 10,
    name: "Corinthian Court, Ruislip",
    slug: "corinthian-court",
    description:
      "A colour-matched bespoke kitchen with wraparound units, feature island, and premium Silestone worktops tailored to the clients' exact requirements.",
    img: "/images/projects/radlett.jpg",
    style: "Bespoke",
  },
  {
    id: 11,
    name: "Maidenhead, Berkshire",
    slug: "maidenhead",
    description:
      "A spacious open-plan kitchen installation combining matte cabinetry with warm oak accents and statement pendant lighting throughout.",
    img: "/images/projects/mill-lane.jpg",
    style: "Contemporary",
  },
  {
    id: 13,
    name: "Signia Court, Wembley",
    slug: "signia-court",
    description:
      "Sleek handleless cabinetry in graphite with integrated Siemens appliances and under-cabinet LED lighting â a precision-engineered urban kitchen.",
    img: "/images/projects/signia-court.jpg",
    style: "Modern",
  },
  {
    id: 14,
    name: "East Horsley, Leatherhead",
    slug: "east-horsley",
    description:
      "A striking Keller kitchen installation with a natural oak finish, Bora hob extractor system, and expansive breakfast island for open-plan living.",
    img: "/images/projects/east-horsley.jpg",
    style: "Keller",
  },
  {
    id: 15,
    name: "Burkes Road, Beaconsfield",
    slug: "burkes-road",
    description:
      "LEICHT Bahia kitchen in a refined white with integrated handle profile, Silestone Keon worktops and Siemens StudioLine appliances throughout.",
    img: "/images/projects/burkes-road.jpg",
    style: "LEICHT",
  },
  {
    id: 16,
    name: "Hallmark Henley Manor Luxury Care Home",
    slug: "carehome",
    description:
      "This is the exterior of the Hallmark Henley Manor Luxury Care Home, featuring a red brick facade with distinct gable roofs. This red brick building is identified as Hallmark Henley Manor, a luxury care home located in Henley-on-Thames.",
    img: "/images/projects/carehome.jpg",
    style: "Exterior",
  },
];
