export type WardrobeOverviewProduct = {
  name: string;
  image: string;
};

export type WardrobeOverviewSection = {
  id: string;
  title: string;
  count: string;
  link: string;
  products: WardrobeOverviewProduct[];
};

export type WardrobeItem = {
  id: string;
  title: string;
  desc: string;
  image: string;
  hoverImage?: string;
};

export type WardrobeCategoryData = {
  slug: string;
  breadcrumb: string;
  title: string;
  shortIntro: string;
  fullIntro: string;
  items: WardrobeItem[];
};

export const wardrobeOverviewSections: WardrobeOverviewSection[] = [
  {
    id: "hinged",
    title: "HINGED DOOR WARDROBES",
    count: "10 Models",
    link: "/bedrooms/wardrobes/hinged-doors",
    products: [
      {
        name: "Hinged door Stave",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-stave.jpg",
      },
      {
        name: "Hinged Door Alfa",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-alfa.jpg",
      },
      {
        name: "Hinged door Liberty",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-liberty.jpg",
      },
      {
        name: "Hinged door Thick",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-thick.jpg",
      },
      {
        name: "Hinged door Vico",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-vico.jpg",
      },
      {
        name: "Hinged door Unika",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-unika.jpg",
      },
      {
        name: "Hinged door Crystal",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-crystal.jpg",
      },
      {
        name: "Hinged door PlissÃ©",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-plisse.jpg",
      },
      {
        name: "Hinged door Gola",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-gola.jpg",
      },
    ],
  },
  {
    id: "sliding",
    title: "SLIDING DOOR WARDROBES",
    count: "12 Models",
    link: "/bedrooms/wardrobes/sliding-doors",
    products: [
      {
        name: "Sliding door Layer",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-layer.jpg",
      },
      {
        name: "Sliding door Alfa",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-alfa.jpg",
      },
      {
        name: "Sliding door Gola",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-gola.jpg",
      },
      {
        name: "Sliding door Crystal",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-crystal.jpg",
      },
      {
        name: "Sliding door PlissÃ©",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-plisse.jpg",
      },
      {
        name: "Sliding door Picture",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-picture.jpg",
      },
      {
        name: "Sliding door Class",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-class.jpg",
      },
      {
        name: "Sliding door Offset",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-offset.jpg",
      },
      {
        name: "Sliding door Middle",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-middle.jpg",
      },
      {
        name: "Sliding door Dover",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-dover.jpg",
      },
      {
        name: "Sliding door Allison",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-allison.jpg",
      },
      {
        name: "Thick Sliding Doors",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-thick.jpg",
      },
    ],
  },
  {
    id: "flush-sliding",
    title: "FLUSH-CLOSING SLIDING DOOR",
    count: "3 Models",
    link: "/bedrooms/wardrobes/flush-sliding",
    products: [
      {
        name: "Flush-closing sliding door Picture",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-picture.jpg",
      },
      {
        name: "Flush-closing sliding door Middle",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-middle.jpg",
      },
      {
        name: "Flush-closing sliding door Class",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-class.jpg",
      },
    ],
  },
  {
    id: "accessories",
    title: "WARDROBE ACCESSORIES",
    count: "3 Models",
    link: "/bedrooms/wardrobes/accessories",
    products: [
      {
        name: "Internal drawer units",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-cassettiere.jpg",
      },
      {
        name: "Wardrobe lighting",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-lighting.jpg",
      },
      {
        name: "Hanging rails",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-rails.jpg",
      },
    ],
  },
  {
    id: "walk-in",
    title: 'WALK-"/assets/uks-leicht-bossa-kera-madero-0480101Kyoto012nah-DiNKQT06.jpg" CLOSETS',
    count: "4 Models",
    link: "/bedrooms/wardrobes/walk-in",
    products: [
      {
        name: "Dedalo system",
        image: "/images/wardrobes/uks-novamobili-wardrobes-walk-dedalo.jpg",
      },
      {
        name: "Walk-in closet Ben",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-cassettiere.jpg",
      },
      {
        name: "Walk-in closet Break",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-walk-break.jpg",
      },
      {
        name: "Island Aristotele",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-walk-aristotele.jpg",
      },
    ],
  },
];

export const wardrobeCategories: Record<string, WardrobeCategoryData> = {
  "hinged-doors": {
    slug: "hinged-doors",
    breadcrumb: "Hinged door wardrobes",
    title: "HINGED DOOR WARDROBES",
    shortIntro:
      "Modern hinged door wardrobes are timeless, versatile, and functional solutions designed to organize your bedroom with architectural precision. With full-height doors, recessed handles, and customizable internal fittings, each model adapts effortlessly to your space.",
    fullIntro:
      "Modern hinged door wardrobes are timeless, versatile, and functional solutions designed to organize your bedroom with architectural precision. With full-height doors, recessed handles, and customizable internal fittings, each model adapts effortlessly to your space — available in matte lacquers, natural wood veneers, and tinted glass finishes.",
    items: [
      {
        id: "stave",
        title: "Hinged door Stave",
        desc: "Door with decorative battens, push-to-open mechanism, available with curved modules.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-stave.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-stave.jpg",
      },
      {
        id: "perry",
        title: "Hinged door Perry",
        desc: "Metal frame with glass door or panels in other materials, including leather, which can be mixed and matched. Available with Panorama opening system.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-perry.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-perry.jpg",
      },
      {
        id: "alfa",
        title: "Hinged Door Alfa",
        desc: "Available in various finishes, it goes with a number of different handle types, including push-to-open system. In the Intono version, it can be painted the same colour as the walls.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-alfa.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-alfa.jpg",
      },
      {
        id: "liberty",
        title: "Hinged door Liberty",
        desc: "Horizontal recessed handle.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-liberty.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-liberty.jpg",
      },
      {
        id: "thick",
        title: "Hinged door Thick",
        desc: "3cm-thick door, goes with a number of different handle types.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-thick.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-thick.jpg",
      },
      {
        id: "vico",
        title: "Hinged door Vico",
        desc: "With recessed vertical handle, can be paired with other wardrobe models.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-vico.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-vico.jpg",
      },
      {
        id: "unika",
        title: "Hinged door Unika",
        desc: "Vertical recessed handle available in 2 heights, available in various finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-unika.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-unika.jpg",
      },
      {
        id: "crystal",
        title: "Hinged door Crystal",
        desc: "Glass door, handle built into frame, can be paired with other wardrobe models, available in folding door version.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-crystal.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-crystal.jpg",
      },
      {
        id: "plisse",
        title: "Hinged door PlissÃ©",
        desc: "The handle is a full-height vertical profile. The door's strips can be in different finishes, available in folding door version.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-plisse.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-plisse.jpg",
      },
      {
        id: "gola",
        title: "Hinged door Gola",
        desc: "Profile handle recessed into the door, additional option of modules with oversized drawers.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-gola.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-hinged-gola.jpg",
      },
    ],
  },
  "sliding-doors": {
    slug: "sliding-doors",
    breadcrumb: "Sliding door wardrobes",
    title: "SLIDING DOOR WARDROBES",
    shortIntro:
      "Sliding door wardrobes are an at once modern and functional complement to an interior scheme, and an increasingly important tool for optimizing the available space. The practical sliding door closing system doesn't encroach on the space, meaning it is also a great option for smaller bedrooms.",
    fullIntro:
      "Sliding door wardrobes are an at once modern and functional complement to an interior scheme, and an increasingly important tool for optimizing the available space. The practical sliding door closing system doesn't encroach on the space, meaning it is also a great option for smaller bedrooms. Muted, modern colours teamed with textured wood and glass inserts deliver tailored elegance.",
    items: [
      {
        id: "layer",
        title: "Sliding door Layer",
        desc: "Metal frame with glass door or with panels in other materials, including leather, which can be mixed and matched.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-layer.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-layer.jpg",
      },
      {
        id: "alfa",
        title: "Sliding door Alfa",
        desc: "Available in various finishes, it goes with a number of different handle types.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-alfa.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-alfa.jpg",
      },
      {
        id: "gola",
        title: "Sliding door Gola",
        desc: "Profile handle recessed into the door.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-gola.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-gola.jpg",
      },
      {
        id: "crystal",
        title: "Sliding door Crystal",
        desc: "Mirrored door, also available with one or two horizontal profiles.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-crystal.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-crystal.jpg",
      },
      {
        id: "plisse",
        title: "Sliding door PlissÃ©",
        desc: "The door's strips can be in different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-plisse.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-plisse.jpg",
      },
      {
        id: "picture",
        title: "Sliding door Picture",
        desc: "Door featuring vertical profile handle, the two panels can have different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-picture.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-picture.jpg",
      },
      {
        id: "class",
        title: "Sliding door Class",
        desc: "The top and bottom panels and central strip making up the door can be in different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-class.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-class.jpg",
      },
      {
        id: "offset",
        title: "Sliding door Offset",
        desc: "The panels can be in different finishes, and there is also a mirrored option for the insert.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-offset.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-offset.jpg",
      },
      {
        id: "middle",
        title: "Sliding door Middle",
        desc: "The top and bottom panels and central strip making up the door can be in different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-middle.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-middle.jpg",
      },
      {
        id: "dover",
        title: "Sliding door Dover",
        desc: "Available in various finishes, with one or two horizontal profiles.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-dover.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-dover.jpg",
      },
      {
        id: "allison",
        title: "Sliding door Allison",
        desc: "Door comes in plain or with metal horizontal profile matching the panel.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-allison.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-allison.jpg",
      },
      {
        id: "thick",
        title: "Thick Sliding Doors",
        desc: "3cm-thick door, goes with a number of different handle types.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-sliding-thick.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-sliding-thick.jpg",
      },
    ],
  },
  "flush-sliding": {
    slug: "flush-sliding",
    breadcrumb: "Flush-closing sliding door",
    title: "FLUSH-CLOSING SLIDING DOOR",
    shortIntro:
      "Flush-closing sliding door wardrobes align seamlessly onto a single coplanar surface when closed, offering the clean visual continuity of a hinged wardrobe with the space-saving convenience of sliding doors.",
    fullIntro:
      "Flush-closing sliding door wardrobes align seamlessly onto a single coplanar surface when closed, offering the clean visual continuity of a hinged wardrobe with the space-saving convenience of sliding doors. Precision damped tracks ensure whisper-quiet operation.",
    items: [
      {
        id: "picture",
        title: "Flush-closing sliding door Picture",
        desc: "Door featuring vertical profile handle, the two panels can have different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-picture.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-flush-picture.jpg",
      },
      {
        id: "middle",
        title: "Flush-closing sliding door Middle",
        desc: "The top and bottom panels and central strip making up the door can be in different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-middle.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-flush-middle.jpg",
      },
      {
        id: "class",
        title: "Flush-closing sliding door Class",
        desc: "The top and bottom panels and central strip making up the door can be in different finishes.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-flush-class.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-flush-class.jpg",
      },
    ],
  },
  "walk-in": {
    slug: "walk-in",
    breadcrumb: "Walk-in closets",
    title: "WALK-IN CLOSETS",
    shortIntro:
      "Choosing one of Novamobili's modern walk-in closets means enhancing your home spaces with premium furniture where raw materials and attention to detail make all the difference. Functionality and practicality are the cornerstones of every design...",
    fullIntro:
      "Choosing one of Novamobili's modern walk-in closets means enhancing your home spaces with premium furniture where raw materials and attention to detail make all the difference. Functionality and practicality are the cornerstones of every design that goes into production: suspended drawer units, drawers with organizers, shelves, walk-in units and pull-out trays are just some of the features you'll find in the Novamobili catalogue. A designer walk-in closet is ideal for reorganizing your spaces in a more rational way, using colours, lines and shapes to inject a more contemporary feel into your bedroom.",
    items: [
      {
        id: "dedalo",
        title: "Dedalo system",
        desc: "Sophisticatedly designed versatile system for configuring walk-in wardrobes, wall systems, home office nooks and bookcases.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-walk-dedalo.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-walk-dedalo-render.jpg",
      },
      {
        id: "ben",
        title: "Walk-in closet Ben",
        desc: "Walk-in closet with side panels, can be fitted out to suit individual needs, including LED lighting option.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-cassettiere.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-walk-ben.jpg",
      },
      {
        id: "break",
        title: "Walk-in closet Break",
        desc: "Slotted rail walk-in closet with no side panels, can be fitted out to suit individual needs, including LED lighting option, back panel also available in mirrored version.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-walk-break.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-walk-break.jpg",
      },
      {
        id: "aristotele",
        title: "Island Aristotele",
        desc: "Freestanding item, designed to sit in the middle of a room and provide a handy place for hanging up clothing accessories.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-walk-aristotele.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-walk-aristotele.jpg",
      },
    ],
  },
  accessories: {
    slug: "accessories",
    breadcrumb: "Wardrobe accessories",
    title: "WARDROBE ACCESSORIES",
    shortIntro:
      "Explore our vast selection of wardrobe accessories, designed to ensure your wardrobe is both functional and well organized. If you want to enhance and add the finishing touch to a Novamobili wardrobe or walk-in closet, this section features all the accessories...",
    fullIntro:
      "Explore our vast selection of wardrobe accessories, designed to ensure your wardrobe is both functional and well organized. If you want to enhance and add the finishing touch to a Novamobili wardrobe or walk-in closet, this section features all the accessories you need to get your interiors shipshape. Our wardrobe accessories come in different categories and materials, meaning you can find the solution ideally suited to your organization needs — from internal drawer units and integrated LED wardrobe lighting to tailored hanging rails.",
    items: [
      {
        id: "cassettiere",
        title: "Internal drawer units",
        desc: "Available in various finishes, sitting on a base unit or shelf, up to 5 drawers.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-cassettiere.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-acc-cassettiere.jpg",
      },
      {
        id: "lighting",
        title: "Wardrobe lighting",
        desc: 'Various "/assets/uks-leicht-bossa-kera-madero-844244886268D10352352544267j20RENDER-DzgfrJse.jpg"/OFF control, placement and size options.',
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-lighting.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-acc-lighting.jpg",
      },
      {
        id: "rails",
        title: "Hanging rails",
        desc: "Metal in bronze finish, also available in motorized clothes lift or exterior rack versions.",
        image: "/images/wardrobes/uks-novamobili-wardrobes-amb-acc-rails.jpg",
        hoverImage: "/images/wardrobes/uks-novamobili-wardrobes-acc-rails.jpg",
      },
    ],
  },
};
