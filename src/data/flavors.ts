export type FlavorId = "eng" | "red" | "green" | "sky" | "blue";

export interface NitroFlavor {
  id: FlavorId;
  name: string;
  tagline: string;
  intensity: string;
  price: number;
  priceLabel: string;
  accentHex: string;
  glowRgba: string;
  hueColor: string | null;
  titleSvg: string;
  titleWidth: number;
  floorSvg: string;
  caffeine: string;
  sugar: string;
  volume: string;
  notes: string;
  featured?: boolean;
  /** Desktop pyramid size tier matching Energy Drink 003 */
  tier: "small" | "medium" | "center";
  /** Figma 1920x1098 Energy Drink 003 coordinates */
  figma: {
    canLeftPct: number;
    canTopPct: number;
    canWidthPct: number;
    canHeightPct: number;
    floorLeftPct: number;
    floorTopPct: number;
    floorWidthPct: number;
    floorHeightPct: number;
    infoLeftPct: number;
    infoTopPct: number;
    infoWidthPct: number;
  };
}

export const NITRO_FLAVORS: NitroFlavor[] = [
  {
    id: "eng",
    name: "Nitro ENG",
    tagline: "Amber Citrus Spark",
    intensity: "High intensity",
    price: 10.58,
    priceLabel: "10.58 $",
    accentHex: "#FF8000",
    glowRgba: "rgba(255, 128, 0, 0.34)",
    hueColor: "#ff8000",
    titleSvg: "/figma/title-nitro-eng.svg",
    titleWidth: 135,
    floorSvg: "/figma/ellipse-floor-sm.svg",
    caffeine: "180 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Crisp blood orange & spiced ginger electrolyte charge for rapid pre-session ignition.",
    tier: "small",
    figma: {
      canLeftPct: (120.2759 / 1920) * 100,
      canTopPct: (392 / 1098) * 100,
      canWidthPct: (167.6551 / 1920) * 100,
      canHeightPct: (442 / 1098) * 100,
      floorLeftPct: (125 / 1920) * 100,
      floorTopPct: (818.6226 / 1098) * 100,
      floorWidthPct: (169 / 1920) * 100,
      floorHeightPct: (25.5094 / 1098) * 100,
      infoLeftPct: (123 / 1920) * 100,
      infoTopPct: (880 / 1098) * 100,
      infoWidthPct: (168 / 1920) * 100,
    },
  },
  {
    id: "red",
    name: "Nitro Red",
    tagline: "Crimson Fruit Surge",
    intensity: "High intensity",
    price: 11.0,
    priceLabel: "11.00 $",
    accentHex: "#FF0000",
    glowRgba: "rgba(255, 0, 0, 0.34)",
    hueColor: "#ff0000",
    titleSvg: "/figma/title-nitro-red.svg",
    titleWidth: 135,
    floorSvg: "/figma/ellipse-floor-med.svg",
    caffeine: "200 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Tart wild cherry & pomegranate infusion fortified with B-complex focus cofactors.",
    tier: "medium",
    figma: {
      canLeftPct: (467.1035 / 1920) * 100,
      canTopPct: (312 / 1098) * 100,
      canWidthPct: (198 / 1920) * 100,
      canHeightPct: (522 / 1098) * 100,
      floorLeftPct: (462 / 1920) * 100,
      floorTopPct: (815 / 1098) * 100,
      floorWidthPct: (217 / 1920) * 100,
      floorHeightPct: (32.7547 / 1098) * 100,
      infoLeftPct: (496 / 1920) * 100,
      infoTopPct: (880 / 1098) * 100,
      infoWidthPct: (168 / 1920) * 100,
    },
  },
  {
    id: "green",
    name: "Nitro Green",
    tagline: "Volt Lime Flagship",
    intensity: "High intensity",
    price: 12.0,
    priceLabel: "12.00 $",
    accentHex: "#E0E600",
    glowRgba: "rgba(224, 230, 0, 0.36)",
    hueColor: null,
    titleSvg: "/figma/title-nitro-green.svg",
    titleWidth: 168,
    floorSvg: "/figma/ellipse-floor-green.svg",
    caffeine: "220 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Our signature 2002 flagship formula. Razor-sharp electric lime snap with clean L-theanine drive.",
    featured: true,
    tier: "center",
    figma: {
      canLeftPct: (831.6897 / 1920) * 100,
      canTopPct: (203 / 1098) * 100,
      canWidthPct: (256.6208 / 1920) * 100,
      canHeightPct: (676.5456 / 1098) * 100,
      floorLeftPct: (828 / 1920) * 100,
      floorTopPct: (852 / 1098) * 100,
      floorWidthPct: (265 / 1920) * 100,
      floorHeightPct: (40 / 1098) * 100,
      infoLeftPct: (880 / 1920) * 100,
      infoTopPct: (915 / 1098) * 100,
      infoWidthPct: (168 / 1920) * 100,
    },
  },
  {
    id: "sky",
    name: "Nitro Sky",
    tagline: "Arctic Glacier Mint",
    intensity: "High intensity",
    price: 11.0,
    priceLabel: "11.00 $",
    accentHex: "#00B2FF",
    glowRgba: "rgba(0, 178, 255, 0.34)",
    hueColor: "#00b2ff",
    titleSvg: "/figma/title-nitro-sky.svg",
    titleWidth: 137,
    floorSvg: "/figma/ellipse-floor-med.svg",
    caffeine: "200 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Sub-zero blue raspberry and chilled peppermint finish built for endurance athletes.",
    tier: "medium",
    figma: {
      canLeftPct: (1288 / 1920) * 100,
      canTopPct: (312 / 1098) * 100,
      canWidthPct: (198 / 1920) * 100,
      canHeightPct: (522 / 1098) * 100,
      floorLeftPct: (1282 / 1920) * 100,
      floorTopPct: (815 / 1098) * 100,
      floorWidthPct: (217 / 1920) * 100,
      floorHeightPct: (32.7547 / 1098) * 100,
      infoLeftPct: (1303 / 1920) * 100,
      infoTopPct: (880 / 1098) * 100,
      infoWidthPct: (168 / 1920) * 100,
    },
  },
  {
    id: "blue",
    name: "Nitro Blue",
    tagline: "Cobalt Berry Freeze",
    intensity: "High intensity",
    price: 10.58,
    priceLabel: "10.58 $",
    accentHex: "#0004FF",
    glowRgba: "rgba(0, 4, 255, 0.36)",
    hueColor: "#0004ff",
    titleSvg: "/figma/title-nitro-blue.svg",
    titleWidth: 149,
    floorSvg: "/figma/ellipse-floor-sm.svg",
    caffeine: "180 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Deep acai & dark blackberry blend engineered for sustained late-night clarity without crash.",
    tier: "small",
    figma: {
      canLeftPct: (1634 / 1920) * 100,
      canTopPct: (392 / 1098) * 100,
      canWidthPct: (167.6551 / 1920) * 100,
      canHeightPct: (442 / 1098) * 100,
      floorLeftPct: (1633 / 1920) * 100,
      floorTopPct: (818.6226 / 1098) * 100,
      floorWidthPct: (169 / 1920) * 100,
      floorHeightPct: (25.5094 / 1098) * 100,
      infoLeftPct: (1634 / 1920) * 100,
      infoTopPct: (880 / 1098) * 100,
      infoWidthPct: (168 / 1920) * 100,
    },
  },
];

/** Center flagship formula (Nitro Green). */
export const FLAGSHIP_FLAVOR: NitroFlavor = NITRO_FLAVORS[2];

/** Surrounding four lineup flavors flanking Nitro Green in Stage 2. */
export const SIDE_FLAVORS: NitroFlavor[] = NITRO_FLAVORS.filter(
  (flavor) => flavor.id !== "green"
);

/** O(1) flavor lookup map indexed by FlavorId. */
export const FLAVOR_BY_ID: Record<FlavorId, NitroFlavor> = Object.fromEntries(
  NITRO_FLAVORS.map((flavor) => [flavor.id, flavor])
) as Record<FlavorId, NitroFlavor>;

export type ShowcaseStage = 0 | 1 | 2;

export type NavTarget = "home" | "shop" | "about" | "gallery" | "contact";

export const NAV_LINKS: { label: string; target: NavTarget }[] = [
  { label: "Home", target: "home" },
  { label: "Shop", target: "shop" },
  { label: "About", target: "about" },
  { label: "Gallery", target: "gallery" },
  { label: "Contact", target: "contact" },
];
