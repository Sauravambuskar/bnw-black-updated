import { MEDIA } from "@/lib/media";

export interface BnwProject {
  slug: string;
  tag: string;
  name: string;
  brand?: string;
  tagline?: string;
  description: string;
  meta: readonly string[];
  image: string;
  imageFit?: "cover" | "contain";
  brochure: string;
  overview: string;
  amenities: readonly string[];
  residenceTypes: readonly string[];
  locationHighlights: readonly string[];
  gallery: readonly { src: string; alt: string }[];
}

export const PROJECTS: readonly BnwProject[] = [
  {
    slug: "orvessa-residences",
    tag: "Al Furjan, Dubai",
    name: "Orvessa Residences",
    description:
      "A Dubai-based Michel Adam branded residence designed for investors who want an accessible entry into BNW's portfolio, with 1, 2 and 3-bedroom layouts, rooftop pool, wellness, co-working and family amenities.",
    meta: ["From AED 1.27M", "92 apartments", "Q3 2028"],
    image: MEDIA.projects.orvessa,
    imageFit: "contain",
    brochure: MEDIA.brochures.orvessa,
    overview:
      "Positioned in Al Furjan, Orvessa combines urban convenience with a sculptural facade inspired by the fluid motion of ocean waves. The building is designed across two basements, a ground floor, two podium levels, 14 residential floors, and a rooftop.",
    amenities: [
      "Family Seating Area",
      "Gym",
      "Rooftop Pool",
      "BBQ Area",
      "Outdoor Lounge",
      "Co-working Space",
      "Steam & Sauna",
      "Kids Play Area",
    ],
    residenceTypes: ["1 Bedroom", "2 Bedrooms", "3 Bedrooms", "Retail"],
    locationHighlights: [
      "7 minutes to Al Furjan Metro",
      "9 minutes to Expo City Dubai",
      "16 minutes to Palm Jumeirah",
    ],
    gallery: [
      {
        src: "/media/projects/orvessa-residences/01-overview.webp",
        alt: "Orvessa Residences architecture and interiors",
      },
      {
        src: "/media/projects/orvessa-residences/02-residences.webp",
        alt: "Orvessa Residences rooftop pool and project facts",
      },
    ],
  },
  {
    slug: "taj-wellington-mews",
    tag: "Al Marjan Island",
    name: "Taj Wellington Mews",
    brand: "Taj",
    tagline: "Heritage · Wellness",
    description:
      "Taj-branded twin-tower hotel apartments on Al Marjan Island, built around ocean views, refined hospitality, spa, dining, and a premium short-stay rental narrative near the Wynn growth corridor.",
    meta: ["From AED 1.5M", "336 units", "Q1 2028"],
    image: MEDIA.projects.taj,
    brochure: MEDIA.brochures.taj,
    overview:
      "Taj Wellington Mews brings together heritage and innovation through two interconnected towers curving above a circular podium. Ocean views, natural light, fully furnished apartments, and balconies on every level shape a serene island residence.",
    amenities: [
      "Open-Air Cinema",
      "Elite Gym & Fitness Studio",
      "Exquisite Swimming Pool",
      "Signature Dining Restaurant",
      "Rejuvenating Wellness Spa",
      "Zen Meditation Pavilion",
      "Poolside Bar & Lounge",
      "Private Meeting Lounge",
    ],
    residenceTypes: ["Studio", "1 Bedroom", "2 Bedroom", "3 Bedroom", "Retail"],
    locationHighlights: ["Al Marjan Island", "Ras Al Khaimah", "Ocean-view setting"],
    gallery: [
      {
        src: "/media/projects/taj-wellington-mews/01-amenities.webp",
        alt: "Taj Wellington Mews architecture, apartments, and amenities",
      },
      {
        src: "/media/projects/taj-wellington-mews/02-facts.webp",
        alt: "Taj Wellington Mews pool and project facts",
      },
    ],
  },
  {
    slug: "radisson-blu-dubai-central",
    tag: "RAK Central",
    name: "Radisson Blu Dubai Central",
    brand: "Radisson Blu",
    tagline: "Urban · Resort",
    description:
      "Hospitality-led branded residences and hotel living in RAK Central, positioned for the emirate's business, leisure, and live-work-play demand as Ras Al Khaimah scales up.",
    meta: ["From AED 1.12M", "222 apartments", "Q4 2029"],
    image: MEDIA.projects.radisson,
    brochure: MEDIA.brochures.radisson,
    overview:
      "Radisson Blu Residences is conceived as an elevated address guided by comfort, composure, and intelligent urban planning. Architecture, spatial openness, and thoughtfully designed communal areas come together within RAK Central's live-work-play setting.",
    amenities: [
      "Spa & Sauna",
      "Rooftop Pool Bar",
      "Kids Club & Play Areas",
      "Gymnasium",
      "Swimming Pool",
      "Outdoor Cinema",
      "Outdoor Bar",
      "BBQ Areas",
    ],
    residenceTypes: ["Studio", "Executive Suite", "Presidential Suite", "Retail"],
    locationHighlights: [
      "8 minutes to Al Marjan Island",
      "10 minutes to Wynn Resort",
      "15 minutes to RAK International Airport",
      "45 minutes to Dubai International Airport",
    ],
    gallery: [
      {
        src: "/media/projects/radisson-blu-dubai-central/01-facade.webp",
        alt: "Radisson Blu development facade",
      },
      {
        src: "/media/projects/radisson-blu-dubai-central/02-sunset-view.webp",
        alt: "Radisson Blu development at sunset",
      },
      {
        src: "/media/projects/radisson-blu-dubai-central/03-aerial-view.webp",
        alt: "Aerial view of the Radisson Blu development",
      },
      {
        src: "/media/projects/radisson-blu-dubai-central/04-landmark.webp",
        alt: "Radisson Blu landmark architecture",
      },
      {
        src: "/media/projects/radisson-blu-dubai-central/05-amenities.webp",
        alt: "Radisson Blu amenities and pool deck",
      },
      {
        src: "/media/projects/radisson-blu-dubai-central/06-residence.webp",
        alt: "Radisson Blu residence interior",
      },
    ],
  },
  {
    slug: "tonino-lamborghini-residences",
    tag: "Al Marjan Island",
    name: "Tonino Lamborghini Residences",
    brand: "Tonino Lamborghini",
    tagline: "Italian Craftsmanship",
    description:
      "Italian-inspired waterfront residences, penthouses, villas, and mansions on Al Marjan Island, made for buyers seeking a more expressive luxury address with resort-style wellness amenities.",
    meta: ["From AED 1.69M", "378 units", "Q4 2028"],
    image: MEDIA.projects.tonino,
    brochure: MEDIA.brochures.lamborghini,
    overview:
      "Guided by the Tonino Lamborghini ethos of elegance, uncompromised style, design, and innovation, the residences combine Italian sophistication with the sea and sand of Al Marjan Island. Cascading terraces and sky gardens shape its coastal profile.",
    amenities: [
      "Swimming Pool",
      "Kids Pool",
      "Kids Play Area",
      "Parents' Lounge",
      "Gymnasium",
      "Sauna",
      "Yoga Area",
      "Outdoor Cinema",
      "BBQ Area",
      "Zen Garden",
      "Pool Bar",
    ],
    residenceTypes: [
      "Studio",
      "1 Bedroom",
      "2 Bedroom",
      "3 Bedroom",
      "Penthouses",
      "Villas",
      "Mansions",
    ],
    locationHighlights: [
      "5 minutes to Al Marjan Island Boulevard",
      "8 minutes to Wynn Resort",
      "10 minutes to RAK Central",
      "34 minutes to RAK Airport",
    ],
    gallery: [
      {
        src: "/media/projects/tonino-lamborghini-residences/01-facade.webp",
        alt: "Tonino Lamborghini Residences street facade",
      },
      {
        src: "/media/projects/tonino-lamborghini-residences/02-pool.webp",
        alt: "Tonino Lamborghini Residences pool",
      },
      {
        src: "/media/projects/tonino-lamborghini-residences/03-lobby.webp",
        alt: "Tonino Lamborghini Residences lobby",
      },
      {
        src: "/media/projects/tonino-lamborghini-residences/04-gym.webp",
        alt: "Tonino Lamborghini Residences gym",
      },
      {
        src: "/media/projects/tonino-lamborghini-residences/05-living-room.webp",
        alt: "Tonino Lamborghini Residences living room",
      },
      {
        src: "/media/projects/tonino-lamborghini-residences/06-bedroom.webp",
        alt: "Tonino Lamborghini Residences bedroom",
      },
    ],
  },
] as const;

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);
