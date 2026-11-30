import type { HomepageContent } from "@/types/ruheseele";

export const HOMEPAGE_CONTENT: HomepageContent = {
  site: {
    brandName: "RUHE",
    tagline: "Find peace on your journey.",
    instagramUrl: "https://www.instagram.com/ruhe.officials/",
    instagramHandle: "@ruhe.officials",
    locationLabel: "Surabaya, East Java",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=l.%20Manukan%20Kasman%20I%20No.100%20a%2C%20Manukan%20Kulon%2C%20Kec.%20Tandes%2C%20Surabaya%2C%20Jawa%20Timur%2060185&t=m&z=10&output=embed&iwloc=near",
    copyrightText: "Copyright © 2025 RUHE. All rights reserved.",
  },

  hero: {
    eyebrow: "CURATED JOURNEYS. MEANINGFUL EXPERIENCES.",
    headlineLine1: "BEYOND THE NOISE.",
    headlineLine2: "INTO SERENITY.",
    description:
      "Discover thoughtfully curated journeys where meaningful experiences, comfort, and the beauty of travel come together.",
    primaryCta: "EXPLORE JOURNEY",
    secondaryCta: "GET TICKET",
    backdropImage: "/images/BG.png",
  },

  philosophy: {
    eyebrow: "THE PHILOSOPHY OF RUHE",
    headline:
      "Sometimes, the greatest luxury is simply having the time to experience life.",
    description:
      "We believe every journey should be more than reaching a destination. It should be an opportunity to discover meaningful moments, appreciate the little details, and experience travel with intention.",
    ctaLabel: "DISCOVER OUR STORY",
    image: "/images/IMG_1275.jpg",
    imageAlt: "Ruhe evening road journey atmosphere",
  },

  film: {
    eyebrow: "THE RUHE EXPERIENCE",
    title: "A journey worth remembering.",
    ctaLabel: "WATCH THE FILM",
    posterImage: "/images/DSC02534.jpg",
    scenes: [
      {
        image: "/images/DSC02534.jpg",
        caption: "01 — Quiet departure as the city lights soften into night.",
      },
      {
        image: "/images/IMG_1253.jpg",
        caption: "02 — Unhurried road miles crafted for stillness and reflection.",
      },
      {
        image: "/images/IMG_1275.jpg",
        caption: "03 — Personal hospitality in every thoughtful detail.",
      },
      {
        image: "/images/IMG_1285.jpg",
        caption: "04 — Moments of calm shared along the horizon.",
      },
    ],
  },

  experiences: [
    {
      id: "the-journey",
      index: "01",
      title: "THE JOURNEY",
      description:
        "Smooth, unhurried road travel designed around space, calm pacing, and the quiet rhythm of the open road.",
      ctaLabel: "EXPLORE",
      image: "/images/IMG_1253.jpg",
      imageAlt: "Curated road journey with Ruhe",
    },
    {
      id: "the-destination",
      index: "02",
      title: "THE DESTINATION",
      description:
        "Thoughtfully selected viewpoints and tranquil stops chosen for atmosphere rather than crowds.",
      ctaLabel: "EXPLORE",
      image: "/images/IMG_1285.jpg",
      imageAlt: "Serene destination stop during Ruhe trip",
    },
    {
      id: "the-moments",
      index: "03",
      title: "THE MOMENTS",
      description:
        "Warm hospitality, curated refreshments, and unscripted pauses that stay with you long after returning.",
      ctaLabel: "EXPLORE",
      image: "/images/IMG_1332.jpg",
      imageAlt: "Meaningful travel moments with Ruhe",
    },
  ],

  servicesHeadline: "We are giving help you to get peace your souls.",
  packages: [
    {
      id: "reguler",
      code: "01",
      name: "REGULAR EXPERIENCE",
      experienceType: "Curated Serenity Ride",
      description:
        "Our essential Ruhe journey crafted for travelers seeking a calm, well-paced escape with thoughtful hospitality from departure to return.",
      inclusions: [
        "Official Ruhe T-Shirt",
        "Curated Snacks and Drinks",
        "Official Ticket Trip Access",
      ],
      duration: "Single Session Journey",
      priceIdr: 370000,
      priceFormatted: "IDR 370.000,00",
      detailHref: "#consultation",
      featured: false,
    },
    {
      id: "exclusive",
      code: "02",
      name: "EXCLUSIVE EXPERIENCE",
      experienceType: "Elevated Private Comfort",
      description:
        "An elevated tier with dedicated priority coordination, enhanced personal comfort, and full access to our signature Ruhe trip inclusions.",
      inclusions: [
        "Official Ruhe T-Shirt",
        "Curated Snacks and Drinks",
        "Official Ticket Trip Access",
        "Priority Trip Coordination & Dedicated Lounge Comfort",
      ],
      duration: "Single Session Journey · Priority Tier",
      priceIdr: 470000,
      priceFormatted: "IDR 470.000,00",
      detailHref: "/product/ticket-exclusive",
      featured: true,
    },
  ],

  standardHeadline: "Every detail matters.",
  standards: [
    {
      number: "01",
      title: "Thoughtfully Curated",
      description:
        "Every route, stop, and timing is planned with intention so nothing feels rushed or ordinary.",
      image: "/images/IMG_1253.jpg",
      imageAlt: "Thoughtfully curated route",
    },
    {
      number: "02",
      title: "Comfort-Focused",
      description:
        "Calm cabin atmosphere, curated refreshments, and unhurried pacing built around your ease.",
      image: "/images/IMG_1275.jpg",
      imageAlt: "Comfort-focused travel",
    },
    {
      number: "03",
      title: "Personal Attention",
      description:
        "Attentive hosts who understand your need for space, quiet, and warm, genuine hospitality.",
      image: "/images/IMG_1285.jpg",
      imageAlt: "Personal hospitality attention",
    },
    {
      number: "04",
      title: "Quality Experience",
      description:
        "Consistent care in every touchpoint—turning the journey itself into a lasting memory.",
      image: "/images/DSC02534.jpg",
      imageAlt: "Quality travel experience",
    },
  ],

  stories: [
    {
      id: "story-1",
      quote:
        "I expected a simple evening ride out of the city. Instead, every pause felt unhurried and deeply restorative—from the quiet music in the cabin to the warmth of the hosts.",
      expectation: "Looking for a calm reset away from daily noise",
      author: "Andi P.",
      journeyLabel: "Exclusive Experience · Surabaya",
      image: "/images/IMG_1253.jpg",
      imageAlt: "Traveler evening road view",
    },
    {
      id: "story-2",
      quote:
        "What made the journey memorable wasn’t just where we stopped, but how effortless everything felt. Nothing was rushed, and every detail was already taken care of.",
      expectation: "Wanted thoughtful hospitality without crowded tours",
      author: "Siti R.",
      journeyLabel: "Regular Experience · Surabaya",
      image: "/images/DSC02534.jpg",
      imageAlt: "Serene night drive atmosphere",
    },
    {
      id: "story-3",
      quote:
        "Ruhe treats travel as an art of stillness. You arrive back feeling lighter, clearer, and genuinely cared for.",
      expectation: "Seeking an intentional, meaningful escape",
      author: "Budi S.",
      journeyLabel: "Exclusive Experience · Surabaya",
      image: "/images/IMG_1332.jpg",
      imageAlt: "Ruhe journey moments",
    },
  ],

  ourStory: {
    eyebrow: "OUR STORY",
    headline: "A different perspective on every journey.",
    description:
      "Born in Surabaya from a simple conviction—that stillness is the birthplace of clarity—Ruhe brings together hospitality, creative direction, and intentional travel.",
    ctaLabel: "MEET RUHE",
    image: "/images/bg2.png",
    signatureImage: "/images/ruheee.png",
    valuesQuote:
      "These are the three values of a company with its own unique identity.",
    coreValues: [
      {
        number: "01",
        title: "Creativity",
        description:
          "We believe that stillness is the birthplace of creativity. From the quiet of the night road, fresh and meaningful ideas emerge naturally.",
      },
      {
        number: "02",
        title: "Innovation",
        description:
          "We are committed to daring innovation—blending curated nocturnal routes, warm cabin ambiance, and effortless hospitality.",
      },
      {
        number: "03",
        title: "Unique",
        description:
          "We embody a unique philosophy where the journey itself becomes a sanctuary for reflection, inspiration, and lasting memories.",
      },
    ],
    vision:
      "To become a sanctuary on wheels that inspires calm, comfort, and freedom through every night journey—turning each ride into a meaningful moment of reflection and inner peace.",
    mission:
      "To deliver intuitive and personalized night-driving experiences that understand the rider’s emotional need for space, quiet, and reflection throughout the journey.",
    whatWeDo:
      "We curate unhurried nocturnal road journeys in Surabaya—combining tranquil routes, warm cabin hospitality, curated refreshments, and thoughtful keepsakes.",
    whatWeWork:
      "We work with intentional pacing, personal attention to every guest, and atmospheric route curation so every kilometer feels restorative from departure to return.",
    team: [
      {
        name: "Rafi",
        role: "Chief Executive Officer",
        image: "/images/team-avatar.png",
      },
      {
        name: "Ilham Fahmi",
        role: "Chief Technology Officer",
        image: "/images/team-avatar.png",
      },
      {
        name: "Zein",
        role: "Chief Operating Officer",
        image: "/images/team-avatar.png",
      },
    ],
  },

  finalConversion: {
    headline: "Your next meaningful journey starts here.",
    description:
      "Tell us what kind of experience you are looking for. Let us help you discover a journey that feels right for you.",
    primaryCta: "PLAN YOUR JOURNEY",
    secondaryCta: "CONTACT RUHE",
  },
};

