export interface SiteSettings {
  brandName: string;
  tagline: string;
  instagramUrl: string;
  instagramHandle: string;
  locationLabel: string;
  mapEmbedUrl: string;
  copyrightText: string;
}

export interface HeroContent {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  backdropImage: string;
}

export interface PhilosophyContent {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface FilmContent {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  posterImage: string;
  scenes: {
    image: string;
    caption: string;
  }[];
}

export interface ExperienceCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface ServicePackage {
  id: "reguler" | "exclusive";
  code: string;
  name: string;
  experienceType: string;
  description: string;
  inclusions: string[];
  duration: string;
  priceIdr: number;
  priceFormatted: string;
  detailHref: string;
  featured?: boolean;
}

export interface StandardItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CustomerStory {
  id: string;
  quote: string;
  expectation: string;
  author: string;
  journeyLabel: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface HomepageContent {
  site: SiteSettings;
  hero: HeroContent;
  philosophy: PhilosophyContent;
  film: FilmContent;
  experiences: ExperienceCategory[];
  servicesHeadline: string;
  packages: ServicePackage[];
  standardHeadline: string;
  standards: StandardItem[];
  stories: CustomerStory[];
  ourStory: {
    eyebrow: string;
    headline: string;
    description: string;
    ctaLabel: string;
    image: string;
    signatureImage: string;
    valuesQuote: string;
    coreValues: {
      number: string;
      title: string;
      description: string;
    }[];
    vision: string;
    mission: string;
    whatWeDo: string;
    whatWeWork: string;
    team: TeamMember[];
  };
  finalConversion: {
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

