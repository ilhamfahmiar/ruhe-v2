export interface JourneyChapter {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  cameraZ: number;
  cameraY: number;
  accentHex: string;
}

export interface RuhePackage {
  id: "reguler" | "exclusive";
  name: string;
  badge?: string;
  priceIdr: number;
  priceFormatted: string;
  tagline: string;
  inclusions: string[];
  highlight: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface TestimonialItem {
  name: string;
  packageType: string;
  quote: string;
  rating: number;
}

export const RUHE_BRAND = {
  name: "RUHE",
  domain: "ruheseele.com",
  tagline: "Find peace on your night journey.",
  heroHeadline: "Shaping Stillness into Creative Brilliance",
  heroSubheadline:
    "Menikmati ketenangan dalam perjalanan berkendara di malam hari — di bawah temaram lampu kota dan langit malam, setiap kilometer menjadi ruang refleksi yang elegan dan membekas.",
  valuesQuote:
    "These are the three values of a company with its own unique identity.",
  soulQuote: "We Are Giving Help You to Get Peace Your Souls",
  vision:
    "To become a sanctuary on wheels that inspires calm, comfort, and freedom through every night journey—turning each ride into a meaningful moment of reflection and inner peace.",
  mission:
    "To deliver intuitive and personalized night-driving experiences that understand the rider’s emotional need for space, quiet, and reflection throughout the journey.",
  instagramUrl: "https://www.instagram.com/ruhe.officials/",
  email: "hello@ruheseele.com",
};

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "stillness",
    step: "01",
    title: "Midnight Stillness",
    subtitle: "Quiet roads, clear mind",
    description:
      "Saat malam tiba dan jalanan melambat, kabin yang tenang menjadi tempat terbaik untuk melepas penat. In every moment of stillness, we create something bold, fresh, and unforgettable.",
    cameraZ: 18,
    cameraY: 3.3,
    accentHex: "#248acc",
  },
  {
    id: "creativity",
    step: "02",
    title: "Creativity",
    subtitle: "Born from nocturnal calm",
    description:
      "We believe that stillness is the birthplace of creativity. Dari heningnya perjalanan malam, ide-ide segar dan bermakna lahir secara alami tanpa gangguan hiruk pikuk siang.",
    cameraZ: 10,
    cameraY: 4.0,
    accentHex: "#60a5fa",
  },
  {
    id: "innovation",
    step: "03",
    title: "Innovation",
    subtitle: "Elevated night comfort",
    description:
      "We are committed to daring innovation — memadukan rute malam yang terkurasi, pencahayaan kabin yang hangat, dan kenyamanan berkendara yang meninggalkan kesan mendalam.",
    cameraZ: 2,
    cameraY: 3.1,
    accentHex: "#d9b97c",
  },
  {
    id: "unique",
    step: "04",
    title: "Unique Philosophy",
    subtitle: "Every ride is a sanctuary",
    description:
      "We are not just another travel experience — we embody a unique philosophy where the night drive itself becomes reflection, inspiration, and meaningful connection.",
    cameraZ: -6,
    cameraY: 4.3,
    accentHex: "#d9b97c",
  },
];

export const RUHE_PACKAGES: RuhePackage[] = [
  {
    id: "reguler",
    name: "REGULER",
    priceIdr: 370000,
    priceFormatted: "IDR 370.000,00",
    tagline: "Whatever your choice and feel the vibe of nocturnal serenity.",
    inclusions: [
      "Ticket Trip (Curated Night Drive Route)",
      "Ruhe Signature T-Shirt",
      "Warm Snacks and Drinks",
    ],
    highlight: false,
  },
  {
    id: "exclusive",
    name: "EXCLUSIVE",
    badge: "Signature Night",
    priceIdr: 470000,
    priceFormatted: "IDR 470.000,00",
    tagline: "Elevated night-driving comfort with limited-edition keepsakes.",
    inclusions: [
      "Priority Ticket Trip & Scenic Night Seating",
      "T-Shirt Limited Edition",
      "Artisan Snacks and Warm Drinks",
    ],
    highlight: true,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Ilham Fahmi",
    role: "CTO",
    image: "/images/team-avatar.png",
  },
  {
    name: "Rafi",
    role: "CEO",
    image: "/images/team-avatar.png",
  },
  {
    name: "ZEIN",
    role: "COO",
    image: "/images/team-avatar.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Nadia Putri",
    packageType: "Exclusive Night Drive",
    quote:
      "Berkendara malam bersama Ruhe benar-benar memberi ruang untuk bernapas. Lampu kota, alunan musik pelan, dan suasananya terasa sangat elegan dan membekas.",
    rating: 5,
  },
  {
    name: "Dimas Pratama",
    packageType: "Reguler Night Drive",
    quote:
      "Cara terbaik menutup minggu yang melelahkan. Jalanan malam terasa damai, minuman hangatnya pas, dan kepala terasa jauh lebih jernih.",
    rating: 5,
  },
  {
    name: "Aulia Rahman",
    packageType: "Exclusive Night Drive",
    quote:
      "Konsep night journey-nya unik banget. Tidak terburu-buru, setiap titik berhenti dipilih dengan estetik, dan timnya sangat menjaga ketenangan peserta.",
    rating: 5,
  },
];
