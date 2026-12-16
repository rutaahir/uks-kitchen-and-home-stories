export type NovacucinaConcept = {
  id: number;
  tag: string;
  title: string;
  desc: string;
  img: string;
  link: string;
};

export const novacucinaHero = {
  src: "/images/novacucina/hero.jpeg",
  alt: "Novacucina Italian Kitchens",
};

export const novacucinaConcepts: NovacucinaConcept[] = [
  {
    id: 1,
    tag: "SISTEMA 2.2_1",
    title: "Sistema 2.2_1",
    desc: "Sleek modern linear layout utilizing handless matte dark cabinetry combined with matching gray oak textures.",
    img: "/images/novacucina/uks-novacucina-2025_novacucina_comp01_p1.jpg",
    link: "/kitchens/novacucina/sistema-2-2-1",
  },
  {
    id: 2,
    tag: "SISTEMA 2.2_2",
    title: "Sistema 2.2_2",
    desc: "Elegant and airy workspace featuring contrasting pure white worktops and warm light timber detailing.",
    img: "/images/novacucina/uks-sistema-2-2-2-hero-bg.jpg",
    link: "/kitchens/novacucina/sistema-2-2-2",
  },
  {
    id: 3,
    tag: "SISTEMA 2.2_3",
    title: "Sistema 2.2_3",
    desc: "Majestic monolith layout emphasizing seamless continuous worktops and rich vertical wood groove accents.",
    img: "/images/novacucina/uks-sistema-2-2-3-hero-bg.jpg",
    link: "/kitchens/novacucina/sistema-2-2-3",
  },
  {
    id: 4,
    tag: "SISTEMA 2.2 FLY_4",
    title: "Sistema 2:2 Fly_4",
    desc: "Minimalist architectural composition with suspended components, open shelving, and a metal profile structure.",
    img: "/images/novacucina/uks-novacucina-2025_novacucina_comp14_gen.jpg",
    link: "/kitchens/novacucina/sistema-2-2-fly-4",
  },
  {
    id: 5,
    tag: "SISTEMA 2.2_5",
    title: "Sistema 2.2_5",
    desc: "Contemporary island hub kitchen displaying soft earth tones, brushed steel details, and integrated LED strip lighting.",
    img: "/images/novacucina/uks-novacucina-2025_novacucine_c9_gen.jpg",
    link: "/kitchens/novacucina/sistema-2-2-5",
  },
  {
    id: 6,
    tag: "SISTEMA PLANET_6",
    title: "Sistema Planet_6",
    desc: "Premium Italian aesthetic combining deep structured stone finishes with dark wood veneered panels.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-planet-6",
  },
  {
    id: 7,
    tag: "SISTEMA 2.2_7",
    title: "Sistema 2.2_7",
    desc: "Smart concealed kitchen featuring sliding pivot panels, hidden appliances, and custom interior organizers.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-2-2-7",
  },
  {
    id: 8,
    tag: "SISTEMA MK1_8",
    title: "Sistema MK1_8",
    desc: "Robust, urban design with concrete texture facades, open shelving units, and clean geometric structures.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-mk1-8",
  },
  {
    id: 9,
    tag: "SISTEMA 2.2_9",
    title: "Sistema 2.2_9",
    desc: "Light-filled space integrating premium glass fronts, warm ambient backlighting, and slim composite stone tops.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-2-2-9",
  },
  {
    id: 10,
    tag: "SISTEMA 2.2_10",
    title: "Sistema 2.2_10",
    desc: "Luxurious dark theme kitchen featuring natural black marble panels, dark brushed lacquer, and gold hardware accents.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-2-2-10",
  },
  {
    id: 11,
    tag: "SISTEMA 2.2 FLY_11",
    title: "Sistema 2:2 Fly_11",
    desc: "Modern high-contrast design balancing dark charcoal panels with white marble worktops.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-2-2-fly-11",
  },
  {
    id: 12,
    tag: "SISTEMA 2.2_16",
    title: "Sistema 2.2_16",
    desc: "Industrial-inspired setting with exposed metal frameworks, smoked glass cases, and rustic oak details.",
    img: "/images/novacucina/hero.jpg",
    link: "/kitchens/novacucina/sistema-2-2-16",
  },
  {
    id: 13,
    tag: "SISTEMA 2.2 PLANET_18",
    title: "Sistema 2.2 Planet_18",
    desc: "Elegant L-shape layout incorporating premium white lacquer fronts, wood breakfast bars, and clean lines.",
    img: "/images/novacucina/uks-sistema-2-2-1-related-3.jpg",
    link: "/kitchens/novacucina/sistema-2-2-planet-18",
  },
  {
    id: 14,
    tag: "SISTEMA 2.2 LINE_19",
    title: "Sistema 2.2 Line_19",
    desc: "Futuristic handles design utilizing grooved line aluminum grip channels and matte satin finishes.",
    img: "/images/novacucina/uks-sistema-2-2-1-related-2.jpg",
    link: "/kitchens/novacucina/sistema-2-2-line-19",
  },
  {
    id: 15,
    tag: "SISTEMA 2.2_20",
    title: "Sistema 2.2_20",
    desc: "Monochromatic composition featuring matte cement gray surfaces, built-in black profiles, and matching sinks.",
    img: "/images/novacucina/uks-sistema-2-2-1-related-1.jpg",
    link: "/kitchens/novacucina/sistema-2-2-20",
  },
];

export type TraditionalKitchen = {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  closerLook: { heading: string; description: string }[];
  colors: { name: string }[];
  atAGlance: { style: string; colour: string; design: string };
};

export const traditionalHero = {
  src: "/images/traditional/hero.png",
  alt: "Bespoke Traditional Kitchens",
};

export const traditionalKitchens: TraditionalKitchen[] = [
  {
    id: 1,
    slug: "charlotte-cashmere",
    name: "Charlotte Cashmere",
    subtitle: "Handcrafted In-Frame Elegance in Soft Warm Cashmere",
    description:
      "This beautiful Charlotte kitchen painted Cashmere includes an elegant island featuring curved doors and integrated seating. The Oak chopping board and tray units, sloped internal dovetail drawers, coffee station and stunning walk-in pantry demonstrate the perfect fusion of design and functionality.",
    image: "/images/traditional/charlotte-cashmere.png",
    closerLook: [
      {
        heading: "Pantry Perfection",
        description:
          "A stunning walk-in pantry featuring practical open oak shelving and half ladder for those hard-to-reach heights.",
      },
      {
        heading: "Beautiful On The Inside",
        description:
          "Opt for oak pull out drawers for storing and accessing everyday items with ease.",
      },
      {
        heading: "Coffee Station Of Dreams!",
        description:
          "An integrated coffee machine framed in oak and accompanied by open shelving and handcrafted oak drawers for all your coffee supplies.",
      },
      {
        heading: "Finishing Touches",
        description:
          "Contemporary brushed nickel bar handles provide a stunning contrast to the warm, traditional tones of painted cashmere. Handle AN-385",
      },
      {
        heading: "Curved Details",
        description:
          "Curved doors on the large island not only add an interesting design dimension but they enable an ergonomic flow around the kitchen.",
      },
      {
        heading: "Classic Canopy",
        description:
          "A quintessential feature of a classic style kitchen, this canopy incorporates beautiful beaded detail and is perfectly framed by tall glazed feature doors.",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Cashmere",
      design: "Beaded Shaker",
    },
  },
  {
    id: 2,
    slug: "jasper-viridian",
    name: "Jasper Viridian",
    subtitle: "Dramatic Architectural In-Frame in Bold Forest Viridian",
    description:
      "Jasper painted Viridian contrasts beautifully with the White Oak display units and brass handles. This stylish design is enhanced with the dramatic framing of the fridge freezer unit which is also reflected in the stunning dresser unit with bi-fold doors.",
    image: "/images/traditional/jasper-viridian.png",
    closerLook: [
      {
        heading: "Luxurious Design",
        description:
          "Luxury and warmth with finishing touches such as open oak shelving, ambient lighting and feature glazed frames complete with rich brassware for the tap and door handles.",
      },
      {
        heading: "Oak Detailing",
        description:
          "Beautiful oak X-box wine rack works in harmony with the rich tones of painted Virdian.",
      },
      {
        heading: "Sophisticated Storage",
        description:
          "Stunning dresser unit featuring stylish bi-fold doors and oak shelving complimented by soft LED under cabinet lighting for an ambient glow.",
      },
      {
        heading: "Can You Handle It?",
        description:
          "Brushed brass contemporary style handles create a stunning balance with the bold tones of painted Virdian and the linear profiling of the Jasper door. Handle AN-277",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Viridian",
      design: "Shaker",
    },
  },
  {
    id: 3,
    slug: "yorkton-heritage-green-slate-blue",
    name: "Yorkton Heritage Green & Slate Blue",
    subtitle: "Classic Beaded In-Frame Dual-Tone Heritage Composition",
    description:
      "When it comes to creating a truly exceptional kitchen you need to go beyond the obvious. Here the Yorkton kitchen sits effortlessly in a traditional period home with plenty of space for entertaining family and friends.",
    image: "/images/traditional/yorkton-heritage-green-slate-blue.png",
    closerLook: [
      {
        heading: "Ornate Overmantle",
        description:
          "Create a focal point in your kitchen by opting for a beatiful overmantle and accompany with feature glazed frames either side of the range cooker.",
      },
      {
        heading: "Gothic Inspired",
        description:
          "An integrated fridge and larder stand either side of this magnificent glazed dresser with ornate Gothic frames.",
      },
      {
        heading: "Maximise Your Storage Space",
        description:
          "Make the most of your hallway by creating additional storage for everyday items which are neatly concealed but easily accessed.",
      },
      {
        heading: "Rich Contrasts",
        description:
          "Painted Slate Blue provides the perfect canvas for luxurious brushed brass modern D-handles. Handle AN-277",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Heritage Green & Slate Blue",
      design: "Beaded Shaker",
    },
  },
  {
    id: 4,
    slug: "regent-willow",
    name: "Regent Willow",
    subtitle: "Timeless British Joinery in Serene Natural Willow Green",
    description:
      "This exquisite Regent kitchen painted Willow perfectly demonstrates its versatility and beauty. The Willow cabinetry is offset with simple white walls allowing the colour to pop while complementing the natural colours of the outside space.",
    image: "/images/traditional/regent-willow.png",
    closerLook: [
      {
        heading: "Country Chic",
        description:
          "A traditionally inspired kitchen island designed to give you more preparation space, storage and style without losing that rustic country vibe.",
      },
      {
        heading: "Beautiful Meets Practical",
        description:
          "A functional space doesn't have to be compromised when it comes to its design aesthetics as showcased here in this beautiful utility / bootroom area. Features include top box glazed frames and oak T & G panelling.",
      },
      {
        heading: "Seamless Design",
        description:
          "Consider complimenting your kitchen design by extending your furniture choice to other areas in your home, such as this quirky walk-in pantry, accessible through Willow painted glazed, double doors.",
      },
      {
        heading: "Finishing Touches",
        description:
          "Soft curves on this bespoke canopy paired with rich antique brass handles add to the rustic charm of this traditional space. Handle AN-364",
      },
      {
        heading: "Beyond The Kitchen",
        description:
          "Continue your kitchen design into other adjoining areas of the home such as this bootroom.",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Willow",
      design: "Shaker",
    },
  },
  {
    id: 5,
    slug: "sutton-shell-gun-metal-grey",
    name: "Sutton Shell & Gun Metal Grey",
    subtitle: "Sophisticated Dual-Tone In-Frame with Sculpted Mouldings",
    description:
      "The kitchen shown here features Sutton painted Shell and Gun Metal Grey. The rich, luxurious Walnut finish used for several of the accessories contrasts exquisitely with its painted surroundings.",
    image: "/images/traditional/sutton-shell-gun-metal-grey.png",
    closerLook: [
      {
        heading: "Island Features",
        description:
          "This impressive barrel unit on the island is a fine example of how contrasting colours and finishes work in harmony to achieve something truly impeccable.",
      },
      {
        heading: "Walnut Finishes",
        description:
          "A rich walnut wine rack which perfectly blends with the Gun Metal Grey painted finish in the top box glazed frames.",
      },
      {
        heading: "Beautifully Bespoke",
        description:
          "Curved walnut design features compliment the ornate marble worktop for an ultimate touch of luxury.",
      },
      {
        heading: "Uniquely Different",
        description:
          "This stunning conical pedestal feature aptly showcases the expert craftsmanship behind the Novelle Furniture Collection.",
      },
      {
        heading: "Beautiful On The Inside",
        description:
          "Deep pan drawer internals crafted in a rich walnut to blend seamlessly with exterior walnut features.",
      },
      {
        heading: "Decorative Covers",
        description:
          "These bespoke screens have been cleverly designed to hide unsightly radiators and are painted to match the rest of the cabinetry, resulting in a stunning kitchen space.",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Shell & Gun Metal Grey",
      design: "Shaker",
    },
  },
  {
    id: 6,
    slug: "charlotte-marine",
    name: "Charlotte Marine",
    subtitle: "Majestic Deep Blue In-Frame Cabinetry with Curved Island Flow",
    description:
      "With its unique raised moulded beading, devised to accentuate the highlights and shadows of this ornate door, a Charlotte kitchen will never be matched for style, quality or opulence, all whilst fulfilling its practical requirements.",
    image: "/images/traditional/charlotte-marine.png",
    closerLook: [
      {
        heading: "Integrated Dining",
        description:
          "Cosy yet practical bench seating occupies this window space perfectly, feature T & G panelling adds a further touch of character.",
      },
      {
        heading: "All In The Detail",
        description:
          "Island featuring open oak shelving for everyday items and integrated oak wine bottle rack",
      },
      {
        heading: "Statement Island",
        description:
          "Oversized central island featuring pastry bench with oak worktop and slatted shelving",
      },
      {
        heading: "Quirky Characteristics",
        description:
          "Polished nickel cups and knobs create a striking contrast with the deep hues of painted Marine. Plain Glazed feature frames, T & G panelling and concave doors all add character to this bolder kitchen design. Handle AN-156",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Shell",
      },
      {
        name: "Mussel",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Stone",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Graphite",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Marine",
      design: "Beaded Shaker",
    },
  },
  {
    id: 7,
    slug: "sutton-dust-grey-light-grey",
    name: "Sutton Dust Grey & Light Grey",
    subtitle: "Understated Modern-Classic In-Frame with Layered Grey Tones",
    description:
      "With its sumptuous finish and thoughtful detailing this shaker-style door is given a new twist with a stepped frame around the centre panel. The colour palette of Dust Grey and Light Grey transfers seamlessly through the kitchen, utility and home study in this stunning modern home.",
    image: "/images/traditional/sutton-dust-grey-light-grey.png",
    closerLook: [
      {
        heading: "Sumptuous Details",
        description:
          "Sutton oozes sophistication when it comes to the finer details. Tall feature frames combined with Georgian frames and a modern canopy design creates something truly majestic in this kitchen space. Handles AN-307 & AN-258",
      },
      {
        heading: "Gorgeous Greys",
        description:
          "The colour palette of Dust Grey and Light Grey transfers seamlessly through the kitchen into the home study of this stunning modern home.",
      },
      {
        heading: "Home Office Haven",
        description:
          "A dedicated home office which is ergononically designed to create a comfortable and functional area which certainly doesn't compromise on the luxuriousness of this stunning space. Features include T & G panelling, plain glazed feature frames and open shelving.",
      },
      {
        heading: "Luxury Laundry Room",
        description:
          "Carry your kitchen design into your laundry room to create a functional space that simplifies your workflow. Opt for a laundry rod for clothing and elevate your appliances for everyday ease of use.",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Dust Grey & Light Grey",
      design: "Shaker",
    },
  },
  {
    id: 8,
    slug: "yorkton-taupe-grey-white-oak",
    name: "Yorkton Taupe Grey & White Oak",
    subtitle: "Warm Earthy Taupe In-Frame Paired with Natural White Oak",
    image: "/images/traditional/hero.png",
    description:
      "This Yorkton kitchen offers elegance and charm with its meticulous detailing and stylish design, enhanced here through a combination of Taupe Grey and White Oak cabinetry. High cornices, fluted pilasters, brass hardware and the dramatic backsplash work perfectly together to create a real sense of opulence.",
    closerLook: [
      {
        heading: "Organised Opulence",
        description:
          "A show-stopping walk-in pantry rich with opulent oak design features such as open shelving for everyday items, X-box wine racks and a half height ladder for those hard to reach spaces.",
      },
      {
        heading: "Boot Room Beauty",
        description:
          "An adjoining boot room is the perfect way to continue your Novelle kitchen design into other areas beyond the kitchen. Stylish bench seating and drawer storage, coupled with tall cabinetry and open shelving maximises space.",
      },
      {
        heading: "Feature Frames",
        description:
          "Bespoke Dasmascus glazed frames adds an interesting design dimension to this stunning dresser unit.",
      },
      {
        heading: "Luxurious Finishes",
        description:
          "A fabulous fusion of White Oak, painted Taupe Grey, brass accessories and rich marble worktops work in harmony to create a warm and luxurious space. Handle AN-305",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Taupe Grey & White Oak",
      design: "Beaded Shaker",
    },
  },
  {
    id: 9,
    slug: "peterborough-gun-metal-grey-brilliant-white",
    name: "Peterborough Gun Metal Grey & Brilliant White",
    subtitle: "Monochromatic Statement In-Frame with Contrast White Oak Island",
    description:
      "A sublime example of âold meets newâ, this Peterborough kitchen will attract admirers from both sides of the fence with its modern, monochromatic look, enhanced by the magnificent central island.",
    image: "/images/traditional/peterborough-gun-metal-grey-brilliant-white.png",
    closerLook: [
      {
        heading: "Oak Detailing",
        description:
          "Handcrafted Solid Oak inset trays sit conveniently either side of the central drawers in the base unit, making them easy to store and to access.",
      },
      {
        heading: "Georgian Inspired",
        description:
          "Beautifully designed Georgian frames, with modern horizontal bar design, grace the Peterborough dresser and are enhanced by warm, ambient internal lighting.",
      },
      {
        heading: "Show-Stopping Island",
        description:
          "This magnificent white oak island sitting proudly in front of the Peterborough dresser, offers both contrast and an extra design dimension to this statement kitchen.",
      },
      {
        heading: "Warm Tones",
        description:
          "This stunning White Oak island provides a warm contrasting tone against the stark backdrop of painted Gun Metal Grey cabinetry.",
      },
      {
        heading: "Modern Accents",
        description:
          "Modernise your inframe design by opting for contemporary finishes such as a stainless steel industrial sink and chrome knobs.",
      },
    ],
    colors: [
      {
        name: "Brilliant White",
      },
      {
        name: "Porcelain",
      },
      {
        name: "Ivory",
      },
      {
        name: "Shell",
      },
      {
        name: "Taupe Grey",
      },
      {
        name: "Mussel",
      },
      {
        name: "Stone",
      },
      {
        name: "Stone Grey",
      },
      {
        name: "Lava",
      },
      {
        name: "Light Grey",
      },
      {
        name: "Dust Grey",
      },
      {
        name: "Gun Metal Grey",
      },
      {
        name: "Graphite",
      },
      {
        name: "Pantry Blue",
      },
      {
        name: "Airforce",
      },
      {
        name: "Parisian Blue",
      },
      {
        name: "Marine",
      },
      {
        name: "Slate Blue",
      },
      {
        name: "Indigo",
      },
      {
        name: "Light Teal",
      },
      {
        name: "Viridian",
      },
      {
        name: "Sage Green",
      },
      {
        name: "Cardamom",
      },
      {
        name: "Willow",
      },
      {
        name: "Heritage Green",
      },
      {
        name: "Deep Forest",
      },
      {
        name: "Cashmere",
      },
      {
        name: "Vintage Pink",
      },
      {
        name: "Lavender Grey",
      },
      {
        name: "Deep Heather",
      },
      {
        name: "Colour Matched",
      },
      {
        name: "White Oak",
      },
    ],
    atAGlance: {
      style: "Classic & Traditional",
      colour: "Gun Metal Grey & Brilliant White",
      design: "Beaded Shaker",
    },
  },
];
