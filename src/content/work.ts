export type WorkCategory = "branding" | "design" | "creative-direction";
export type WorkProject = {
  slug: string;
  name: string;
  categories: WorkCategory[];
  cover: string;
  images: string[];
  video?: { src: string; poster: string; credit: { nl: string; en: string } };
  description: { nl: string; en: string };
  deliverables: { nl: string; en: string };
};

export const workProjects: WorkProject[] = [
  {
    slug: "golden-angel-society",
    name: "Golden Angel Society",
    categories: ["branding"],
    cover: "/images/work/golden-angel.webp",
    images: [
      "/images/work/golden-angel.webp",
      "/images/work/golden-angel-digital.webp",
    ],
    description: {
      nl: "Een merkidentiteit waarin een gouden monogram en verfijnde typografie samenkomen. De visuele stijl vormt de verbinding tussen het merk en de digitale presentatie.",
      en: "A brand identity bringing together a gold monogram and refined typography. The visual style connects the brand with its digital presentation.",
    },
    deliverables: {
      nl: "Logo · Monogram · Visuele identiteit",
      en: "Logo · Monogram · Visual identity",
    },
  },
  {
    slug: "main-beaute",
    name: "Main Beauté",
    categories: ["branding"],
    cover: "/images/work/main-beaute.webp",
    images: [
      "/images/work/main-beaute-logo.webp",
      "/images/work/main-beaute.webp",
    ],
    description: {
      nl: "Een verfijnde visuele identiteit voor Main Beauté. Een helder woordmerk en rustige uitstraling vormen de basis voor de presentatie van het beautymerk.",
      en: "A refined visual identity for Main Beauté. A clear wordmark and considered aesthetic form the foundation of the beauty brand’s presentation.",
    },
    deliverables: {
      nl: "Woordmerk · Visuele identiteit · Digitale presentatie",
      en: "Wordmark · Visual identity · Digital presentation",
    },
  },
  {
    slug: "skye-clothing",
    name: "Skye Clothing",
    categories: ["branding", "creative-direction"],
    cover: "/images/work/skye-tags.webp",
    video: {
      src: "/videos/skye-campaign.mp4",
      poster: "/images/work/skye-video-poster.webp",
      credit: {
        nl: "Creatieve regie: Kairo Creative. Shoot in samenwerking met een foto- en videograaf.",
        en: "Creative direction: Kairo Creative. Shoot in collaboration with a photographer/videographer.",
      },
    },
    images: [
      "/images/work/skye-tags.webp",
      "/images/work/skye-brand-system.webp",
      "/images/work/skye-shoot.webp",
      "/images/work/skye-collection.webp",
      "/images/work/skye-behind-the-scenes.webp",
    ],
    description: {
      nl: "Branding en creatieve richting voor Skye Clothing. Van het herkenbare logo tot de beeldtaal van de shoot: de merkidentiteit krijgt een gezicht in de presentatie van de collectie.",
      en: "Branding and creative direction for Skye Clothing. From the distinctive logo to the shoot’s visual language, the brand identity takes shape in the collection’s presentation.",
    },
    deliverables: {
      nl: "Logo · Visuele identiteit · Kledinglabels · Campagnecontent · Creatieve richting voor de shoot",
      en: "Logo · Visual identity · Clothing labels · Campaign content · Creative direction for the shoot",
    },
  },
  {
    slug: "gigis-bistro",
    name: "Gigi’s Bistro",
    categories: ["design"],
    cover: "/images/work/gigis-bistro.webp",
    images: [
      "/images/work/gigis-bistro.webp",
      "/images/work/gigis-bistro-coasters.webp",
    ],
    description: {
      nl: "Grafisch ontwerp voor Gigi’s Bistro, vertaald naar tastbare toepassingen. Typografie, kleur en verschillende logo-uitwerkingen komen samen op de onderzetters.",
      en: "Graphic design for Gigi’s Bistro, translated into tangible applications. Typography, colour and different logo treatments come together on the coasters.",
    },
    deliverables: {
      nl: "Grafisch ontwerp · Onderzetters",
      en: "Graphic design · Coasters",
    },
  },
  {
    slug: "bw-goodies",
    name: "BW Goodies",
    categories: ["design"],
    cover: "/images/work/bw-goodies.webp",
    images: [
      "/images/work/bw-goodies.webp",
      "/images/work/bw-goodies-monogram.webp",
      "/images/work/bw-goodies-horizontal.webp",
    ],
    description: {
      nl: "Een uitgesproken logo met een speels BW-monogram en een krachtig woordmerk. De verschillende composities laten zien hoe het ontwerp in meerdere formaten kan worden gebruikt.",
      en: "A distinctive logo pairing a playful BW monogram with a bold wordmark. Different compositions show how the design can work across multiple formats.",
    },
    deliverables: {
      nl: "Logo-ontwerp · Monogram · Horizontale en gestapelde varianten",
      en: "Logo design · Monogram · Horizontal and stacked variations",
    },
  },
  {
    slug: "jens-kukru",
    name: "Jen’s Kukru",
    categories: ["branding"],
    cover: "/images/work/jens-kukru.webp",
    images: [
      "/images/work/jens-kukru.webp",
      "/images/work/jens-kukru-identity.webp",
    ],
    description: {
      nl: "Een warme merkidentiteit voor Jen’s Kukru, van logo en kleuren tot de uitwerking op visitekaartjes. De merkrichtlijnen brengen de visuele elementen samen in één herkenbare stijl.",
      en: "A warm brand identity for Jen’s Kukru, from its logo and colours to business card applications. The brand guidelines bring the visual elements together in one recognisable style.",
    },
    deliverables: {
      nl: "Logo · Visuele identiteit · Visitekaartjes · Merkrichtlijnen",
      en: "Logo · Visual identity · Business cards · Brand guidelines",
    },
  },
  {
    slug: "work-division",
    name: "Work Division",
    categories: ["design"],
    cover: "/images/work/work-division.webp",
    images: [
      "/images/work/work-division.webp",
      "/images/work/work-division-symbol.webp",
    ],
    description: {
      nl: "Een grafisch logo-ontwerp voor Work Division. Het beeldmerk en woordmerk vormen samen een helder geheel, met een opvallend turquoise accent.",
      en: "A graphic logo design for Work Division. The symbol and wordmark form a clear composition with a distinctive turquoise accent.",
    },
    deliverables: {
      nl: "Logo-ontwerp · Beeldmerk · Woordmerk",
      en: "Logo design · Brand symbol · Wordmark",
    },
  },
  {
    slug: "royal-touch",
    name: "Royal Touch",
    categories: ["design"],
    cover: "/images/work/royal-touch.webp",
    images: ["/images/work/royal-touch.webp"],
    description: {
      nl: "Een gedetailleerd logo-ontwerp voor Royal Touch. Gouden lijnillustratie en typografie geven de visuele presentatie een verfijnd karakter.",
      en: "A detailed logo design for Royal Touch. Gold line illustration and typography give the visual presentation a refined character.",
    },
    deliverables: {
      nl: "Logo-ontwerp · Lijnillustratie · Typografie",
      en: "Logo design · Line illustration · Typography",
    },
  },
];

export const workCopy = {
  nl: {
    label: "Projecten",
    title: ["Van visie", "naar vorm."],
    introduction:
      "Een selectie van projecten waarin strategie, design en creatieve richting samenkomen.",
    selected: "Geselecteerd werk",
    all: "Alles",
    branding: "Branding",
    design: "Design",
    "creative-direction": "Creatieve richting",
    open: "Bekijk project",
    close: "Sluit project",
    scope: "Wat we hebben gemaakt",
    videoLabel: "Campagnevideo",
    watchVideo: "Bekijk de video",
    empty: "Binnenkort meer werk in deze categorie.",
    next: "Een nieuwe visie begint bij een gesprek.",
    contact: "Vertel over jouw project",
  },
  en: {
    label: "Projects",
    title: ["From vision", "to form."],
    introduction:
      "A selection of projects where strategy, design and creative direction come together.",
    selected: "Selected work",
    all: "All",
    branding: "Branding",
    design: "Design",
    "creative-direction": "Creative Direction",
    open: "View project",
    close: "Close project",
    scope: "What we created",
    videoLabel: "Campaign film",
    watchVideo: "Watch the video",
    empty: "More work in this category coming soon.",
    next: "A new vision begins with a conversation.",
    contact: "Tell us about your project",
  },
};
