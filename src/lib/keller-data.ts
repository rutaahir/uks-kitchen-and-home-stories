export type KellerModel = {
  name: string;
  image: string;
  link: string;
};

export type KellerStyle = {
  id: string;
  title: string;
  desc: string;
  nextTitle: string | null;
  nextId: string | null;
  models: KellerModel[];
};

export const kellerHero = {
  src: "/images/keller/keller.jpeg",
  alt: "Keller Dutch Kitchens",
};

export const kellerStyles: KellerStyle[] = [
  {
    id: "modern",
    title: "Modern kitchens",
    desc: "The modern interior style incorporates sleek, timeless design palettes. In addition to clean lines or a graphic interplay of lines, we are also seeing more and more round shapes these days. The interior is often minimalistic with lots of natural light.",
    nextTitle: "Classic kitchens",
    nextId: "classic",
    models: [
      {
        name: "Suite Life",
        image: "/images/keller/uks-kellermodernkitchens-suite-life-hero.webp",
        link: "/kitchens/keller/modern-kitchens/suite-life",
      },
      {
        name: "Natural Harmony",
        image: "/images/keller/uks-kellermodernkitchens-natural-harmony-hero.webp",
        link: "/kitchens/keller/modern-kitchens/natural-harmony",
      },
      {
        name: "Perfect Sense",
        image: "/images/keller/uks-keller-1920-x-1090-hero-perfectsense.webp",
        link: "/kitchens/keller/modern-kitchens/perfect-sense",
      },
      {
        name: "Black Marble",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-blackmarble.webp",
        link: "/kitchens/keller/modern-kitchens/black-marble",
      },
      {
        name: "City chic",
        image:
          "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-citychic-walnootkaramel.webp",
        link: "/kitchens/keller/modern-kitchens/city-chic",
      },
      {
        name: "Matt Black",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-mattblack.webp",
        link: "/kitchens/keller/modern-kitchens/matt-black",
      },
      {
        name: "Modern Urban",
        image: "/images/keller/uks-kellermodernkitchens-modern-urban-1326-x-884-afbeelding.webp",
        link: "/kitchens/keller/modern-kitchens/modern-urban",
      },
      {
        name: "Nautical Navy",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-nauticalnavy.webp",
        link: "/kitchens/keller/modern-kitchens/nautical-navy",
      },
      {
        name: "Northern Nature",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-northernnature.webp",
        link: "/kitchens/keller/modern-kitchens/northern-nature",
      },
      {
        name: "Pure Basic",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-purebasic.webp",
        link: "/kitchens/keller/modern-kitchens/pure-basic",
      },
      {
        name: "Vogue Vibes",
        image: "/images/keller/uks-kellermodernkitchens-1920-x-1090-hero-voguevibes.webp",
        link: "/kitchens/keller/modern-kitchens/vogue-vibes",
      },
    ],
  },
  {
    id: "classic",
    title: "Classic kitchens",
    desc: "The classic living style is majestic and elegant with rich materials and deep colour palettes. Characteristic are symmetrical lines, ornaments and elements such as columns, panelling, chandeliers, fireplaces and bookcases. The interior evokes a feeling of luxury and wealth.",
    nextTitle: "Country style kitchens",
    nextId: "country",
    models: [
      {
        name: "Retro Vibes",
        image: "/images/keller/uks-keller-retro-vibes-hero.webp",
        link: "/kitchens/keller/classic-kitchens/retro-vibes",
      },
      {
        name: "Natural Weave",
        image: "/images/keller/uks-keller-natural-weave-hero.webp",
        link: "/kitchens/keller/classic-kitchens/natural-weave",
      },
      {
        name: "Calm Flow",
        image: "/images/keller/uks-keller-calm-flow-hero2.webp",
        link: "/kitchens/keller/classic-kitchens/calm-flow",
      },
      {
        name: "Timeless Charm",
        image: "/images/keller/uks-keller-timeless-charm-1326-x-884-afbeelding.webp",
        link: "/kitchens/keller/classic-kitchens/timeless-charm",
      },
      {
        name: "Bliss Boutique",
        image: "/images/keller/uks-keller-1920-x-1090-heroblissboutique.webp",
        link: "/kitchens/keller/classic-kitchens/bliss-boutique",
      },
      {
        name: "Glam Chic",
        image: "/images/keller/uks-keller-1920-x-1090-hero-glamchic.webp",
        link: "/kitchens/keller/classic-kitchens/glam-chic",
      },
      {
        name: "Majestic Mansion",
        image: "/images/keller/uks-keller-1920-x-1090-hero-majesticmansion.webp",
        link: "/kitchens/keller/classic-kitchens/majestic-mansion",
      },
      {
        name: "Marbling Moods",
        image: "/images/keller/uks-keller-marbling-moods-1920-x-1090.webp",
        link: "/kitchens/keller/classic-kitchens/marbling-moods",
      },
      {
        name: "Ocean Breeze",
        image: "/images/keller/uks-keller-1920-x-1090-hero-ocean-breeze.webp",
        link: "/kitchens/keller/classic-kitchens/ocean-breeze",
      },
      {
        name: "OriÃ«ntal Essence",
        image: "/images/keller/uks-keller-oriental-essence-1326-x-884-afbeelding.webp",
        link: "/kitchens/keller/classic-kitchens/oriental-essence",
      },
      {
        name: "Raw Nature",
        image: "/images/keller/uks-keller-1920-x-1090-hero-raw-nature.webp",
        link: "/kitchens/keller/classic-kitchens/raw-nature",
      },
      {
        name: "Tuscan Villa",
        image: "/images/keller/uks-keller-1920-x-1090-hero-tuscan-villa.webp",
        link: "/kitchens/keller/classic-kitchens/tuscan-villa",
      },
    ],
  },
  {
    id: "country",
    title: "Country style kitchens",
    desc: "A country style interior breaths the atmosphere of the outdoors and incorporates many natural materials and botanicals. Inspired by charming holiday homes and cottages, the country style offers warmth, tranquility and cosiness.",
    nextTitle: "Industrial kitchens",
    nextId: "industrial",
    models: [
      {
        name: "Silent River",
        image: "/images/keller/uks-keller-silent-river-hero.webp",
        link: "/kitchens/keller/country-kitchens/silent-river",
      },
      {
        name: "Zen Life",
        image: "/images/keller/uks-keller-keller-keuken-2.webp",
        link: "/kitchens/keller/country-kitchens/zen-life",
      },
      {
        name: "Black Cottage",
        image: "/images/keller/uks-keller-1920-x-1090-hero-blckcottage.webp",
        link: "/kitchens/keller/country-kitchens/black-cottage",
      },
      {
        name: "Cottage Life",
        image: "/images/keller/uks-keller-1920-x-1090-hero-cottagelife.webp",
        link: "/kitchens/keller/country-kitchens/cottage-life",
      },
      {
        name: "Misty Grey",
        image: "/images/keller/uks-keller-1920-x-1090-hero-mistygrey.webp",
        link: "/kitchens/keller/country-kitchens/misty-grey",
      },
      {
        name: "Modern Farmhouse",
        image: "/images/keller/uks-keller-1920-x-1090-hero-modernfarmhouse.webp",
        link: "/kitchens/keller/country-kitchens/modern-farmhouse",
      },
      {
        name: "Natural Basic",
        image: "/images/keller/uks-keller-1920-x-1090-hero-natural-basic.webp",
        link: "/kitchens/keller/country-kitchens/natural-basic",
      },
      {
        name: "New Country",
        image: "/images/keller/uks-keller-1920-x-1090-hero-new-country.webp",
        link: "/kitchens/keller/country-kitchens/new-country",
      },
      {
        name: "Smokey Wood",
        image: "/images/keller/uks-keller-1920-x-1090-hero-smokeywood.webp",
        link: "/kitchens/keller/country-kitchens/smokey-wood",
      },
    ],
  },
  {
    id: "industrial",
    title: "Industrial kitchens",
    desc: "The industrial style of living is reminiscent of old (factory) buildings or lofts. Construction details such as steel beams, concrete or brick are characteristic details in these types of design schemes. Robust and aged materials give this interior a sturdy touch.",
    nextTitle: null,
    nextId: null,
    models: [
      {
        name: "Bold Elegance",
        image: "/images/keller/uks-keller-bold-elegance-hero.webp",
        link: "/kitchens/keller/industrial-kitchens/bold-elegance",
      },
      {
        name: "Urban Nude",
        image: "/images/keller/uks-keller-1920-x-1090-hero-urbannude.webp",
        link: "/kitchens/keller/industrial-kitchens/urban-nude",
      },
      {
        name: "Black Metal",
        image: "/images/keller/uks-keller-1920-x-1090-hero-blckmetal.webp",
        link: "/kitchens/keller/industrial-kitchens/black-metal",
      },
      {
        name: "Brooklyn Brick",
        image: "/images/keller/uks-keller-1920-x-1090-hero-brooklynbrick.webp",
        link: "/kitchens/keller/industrial-kitchens/brooklyn-brick",
      },
      {
        name: "Concrete Jungle",
        image: "/images/keller/uks-keller-1920-x-1090-hero-concretejungle.webp",
        link: "/kitchens/keller/industrial-kitchens/concrete-jungle",
      },
      {
        name: "Dark Rituals",
        image: "/images/keller/uks-keller-1920-x-1090-hero-darkrituals.webp",
        link: "/kitchens/keller/industrial-kitchens/dark-rituals",
      },
      {
        name: "Nature's Choice",
        image: "/images/keller/uks-keller-1920-x-1090-hero-natureschoice.webp",
        link: "/kitchens/keller/industrial-kitchens/natures-choice",
      },
      {
        name: "Rock Solid",
        image: "/images/keller/uks-keller-1920-x-1090-hero-rocksolid.webp",
        link: "/kitchens/keller/industrial-kitchens/rock-solid",
      },
    ],
  },
];
