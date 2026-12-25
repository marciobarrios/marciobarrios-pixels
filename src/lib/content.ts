/** Projects with a film or a still, shown in the carousel. `seconds` marks the ones with a film. */
export const featured = [
  {
    id: "ombra",
    name: "Ombra",
    href: "https://www.useombra.dev/",
    icon: "ombra.svg",
    description: "A lightbox whose code you own. It opens this carousel, too.",
    alt: "Ombra, photos opening from crooked tiles",
    caption: "Ombra. Every photo flies from its own tile, and you can change your mind midway.",
    seconds: 27.7,
  },
  {
    id: "xarrup",
    name: "Xarrup",
    href: "https://xarrup.app/",
    icon: "xarrup.svg",
    description: "A passport for Barcelona’s speciality coffee.",
    alt: "Xarrup, coffee cards printed like passport pages",
    caption: "Xarrup. Coffee cards with the guilloches, stamps, and foil of a real passport.",
    seconds: 39.4,
  },
  {
    id: "arreu",
    name: "Arreu",
    href: "https://arreu.app/",
    icon: "arreu.svg",
    description: "Mark where you’ve been on a globe engraved like a banknote.",
    alt: "Arreu, a line-engraved globe with the visited countries in color",
    caption: "Arreu. Tap a country and the ink spreads from your finger, across an engraved globe.",
    seconds: 31.5,
  },
  {
    id: "cara-b",
    name: "Cara B",
    href: "https://carab.marciobarrios.com/",
    icon: "cara-b.svg",
    description: "A family game: hear a song, then place it on your timeline.",
    alt: "Cara B, a record player with a spinning vinyl",
    caption: "Cara B. A record that takes its time to spin up, and to stop. Sound on.",
    seconds: 33.6,
  },
  {
    id: "punxada",
    name: "Punxada",
    href: "https://punxada.vercel.app/",
    icon: "punxada.svg",
    description: "The vaccines to ask about before a trip, from official sources.",
    alt: "Punxada, vaccine recommendations stamped onto a yellow card",
    caption: "Punxada. Recommendations land like ink stamps on a vaccination card.",
    seconds: 25.3,
  },
  {
    id: "padelaso",
    name: "Padelaso",
    href: "https://www.padelaso.com/",
    icon: "padelaso.svg",
    description: "Padel matches, friendly rivalries, and the stats to settle them.",
    alt: "Padelaso, a player card tilting under a finger",
    caption: "Padelaso. A card with some weight to it, and a mascot that gets dizzy.",
    seconds: 29,
  },
] as const;

export const projects = [
  {
    name: "Endevina’m",
    href: "https://www.endevinam.com/",
    icon: "endevinam.svg",
    description: "A family guessing game. Make a sound, act it out, laugh a little.",
    category: "Play",
  },
  {
    name: "Adivina la peli",
    href: "https://adivinalapeli.vercel.app/",
    icon: "pelicula.svg",
    description: "Movie charades for your next night with friends. Popcorn optional.",
    category: "Play",
  },
  {
    name: "Próximas series",
    href: "https://proximas-series.vercel.app/",
    icon: "series.svg",
    description: "Find your next series and keep an eye on upcoming releases.",
    category: "Watch",
  },
  {
    name: "Compra Sostenible",
    href: "https://www.comprasostenible.co/",
    icon: "compra.ico",
    description: "A directory of local brands for more thoughtful everyday shopping.",
    category: "Discover",
  },
  {
    name: "Viajo, Luego Existo",
    href: "https://www.viajoluegoexisto.co/",
    icon: "viajo.ico",
    description: "Stories, photographs, and guides from a backpack around the world.",
    category: "Travel",
  },
  {
    name: "Retro tool",
    href: "https://www.retrotool.app/",
    icon: "retrotool.webp",
    description: "A simple, free space for teams to reflect and get better together.",
    category: "Collaborate",
  },
  {
    name: "Can Peguera",
    href: "https://can-peguera.vercel.app/",
    icon: "can-peguera.svg",
    description: "A documentary archive of a Barcelona neighbourhood and its living memory.",
    category: "History",
  },
  {
    name: "Can Solei",
    href: "https://can-solei.vercel.app/",
    icon: "can-solei.svg",
    description: "A bilingual cultural guide to a Badalona park and its many stories.",
    category: "Explore",
  },
  {
    name: "Made in Honduras",
    href: "https://madeinhonduras.net/",
    icon: "madeinhonduras.svg",
    description: "Photographs of Honduras: its people, islands, and wild places.",
    category: "Photography",
  },
] as const;

export const showcase = {
  id: "mito-showcase",
  subtitle: "MITO showcase",
  duration: "1:43",
  description:
    "A selection of the features, interactions, and small details I designed/built for MITO’s infinite canvas.",
} as const;

export const clips = [
  {
    id: "image-generation-loading",
    title: "Worth the wait",
    subtitle: "Image generation",
    description: "A glimpse of the image-generation loading experience on MITO’s infinite canvas.",
  },
  {
    id: "stacked-cards",
    title: "A little less clutter",
    subtitle: "Stacked updates",
    description: "Product updates in a compact card stack, with a little room for discovery.",
  },
  {
    id: "toolbar-after",
    title: "Tools within reach",
    subtitle: "Canvas toolbar",
    description: "A closer look at the canvas toolbar, its hover states, and contextual tooltips.",
  },
] as const;
