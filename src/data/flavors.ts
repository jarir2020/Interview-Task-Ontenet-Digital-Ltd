export type FlavorId = "eng" | "red" | "green" | "sky" | "blue";

export interface NitroFlavor {
  id: FlavorId;
  name: string;
  tagline: string;
  intensity: string;
  price: number;
  priceLabel: string;
  image: string;
  accentHex: string;
  glowRgba: string;
  caffeine: string;
  sugar: string;
  volume: string;
  notes: string;
  featured?: boolean;
  /** Desktop pyramid scale matching Energy Drink 003 symmetry */
  tierScale: number;
}

export const NITRO_FLAVORS: NitroFlavor[] = [
  {
    id: "eng",
    name: "NITRO ENG",
    tagline: "Amber Citrus Spark",
    intensity: "High intensity",
    price: 10.58,
    priceLabel: "10.58 $",
    image: "/images/can-eng.png",
    accentHex: "#F59E0B",
    glowRgba: "rgba(245, 158, 11, 0.34)",
    caffeine: "180 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Crisp blood orange & spiced ginger electrolyte charge for rapid pre-session ignition.",
    tierScale: 0.74,
  },
  {
    id: "red",
    name: "NITRO RED",
    tagline: "Crimson Fruit Surge",
    intensity: "High intensity",
    price: 11.0,
    priceLabel: "11.00 $",
    image: "/images/can-red.png",
    accentHex: "#EF4444",
    glowRgba: "rgba(239, 68, 68, 0.36)",
    caffeine: "200 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Tart wild cherry & pomegranate infusion fortified with B-complex focus cofactors.",
    tierScale: 0.86,
  },
  {
    id: "green",
    name: "NITRO GREEN",
    tagline: "Volt Lime Flagship",
    intensity: "High intensity",
    price: 12.0,
    priceLabel: "12.00 $",
    image: "/images/can-green.png",
    accentHex: "#E0E600",
    glowRgba: "rgba(224, 230, 0, 0.42)",
    caffeine: "220 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Our signature 2002 flagship formula. Razor-sharp electric lime snap with clean L-theanine drive.",
    featured: true,
    tierScale: 1,
  },
  {
    id: "sky",
    name: "NITRO SKY",
    tagline: "Arctic Glacier Mint",
    intensity: "High intensity",
    price: 11.0,
    priceLabel: "11.00 $",
    image: "/images/can-sky.png",
    accentHex: "#22D3EE",
    glowRgba: "rgba(34, 211, 238, 0.34)",
    caffeine: "200 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Sub-zero blue raspberry and chilled peppermint finish built for endurance athletes.",
    tierScale: 0.86,
  },
  {
    id: "blue",
    name: "NITRO BLUE",
    tagline: "Cobalt Berry Freeze",
    intensity: "High intensity",
    price: 10.58,
    priceLabel: "10.58 $",
    image: "/images/can-blue.png",
    accentHex: "#6366F1",
    glowRgba: "rgba(99, 102, 241, 0.36)",
    caffeine: "180 mg",
    sugar: "0g Sugar",
    volume: "330 ml",
    notes: "Deep acai & dark blackberry blend engineered for sustained late-night clarity without crash.",
    tierScale: 0.74,
  },
];

export type ShowcaseStage = 0 | 1 | 2;

export interface StageDescriptor {
  id: ShowcaseStage;
  code: string;
  label: string;
  hint: string;
}

export const SHOWCASE_STAGES: StageDescriptor[] = [
  {
    id: 0,
    code: "01",
    label: "Hero",
    hint: "Click stage, scroll, or use arrows to ignite",
  },
  {
    id: 1,
    code: "02",
    label: "Heritage",
    hint: "Since 2002 producing — click to unveil all 5 flavors",
  },
  {
    id: 2,
    code: "03",
    label: "Lineup",
    hint: "Select or drag any can to inspect specs in 3D",
  },
];

export type NavTarget = "home" | "shop" | "about" | "gallery" | "contact";

export const NAV_LINKS: { label: string; target: NavTarget }[] = [
  { label: "Home", target: "home" },
  { label: "Shop", target: "shop" },
  { label: "About", target: "about" },
  { label: "Gallery", target: "gallery" },
  { label: "Contact", target: "contact" },
];
