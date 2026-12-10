import { ShowcaseStage } from "@/data/flavors";

/** Figma prototype Smart Animate timing: 2.3s cubic-bezier ease-in-and-out. */
export const FIGMA_TRANSITION = {
  duration: 2.3,
  ease: [0.42, 0, 0.58, 1] as const,
};

/**
 * Vertical off-canvas park offset (1071px / 1098px) where Stage 2 lineup cans,
 * shadows, and labels rest below the artboard in Stage 0 and Stage 1.
 */
export const OFF_CANVAS_DROP_PCT = 97.541;

export interface CenterCanKeyframe {
  top: string;
  scale: number;
  rotate: number;
  coverLeft: string;
}

/** Per-stage transforms for the shared hero/flagship Nitro Green can. */
export const CENTER_CAN_STATES: Record<ShowcaseStage, CenterCanKeyframe> = {
  0: { top: "44.438%", scale: 1.3244, rotate: 90, coverLeft: "-27.57%" },
  1: { top: "52.004%", scale: 2.1994, rotate: 90, coverLeft: "-295.31%" },
  2: { top: "49.296%", scale: 1, rotate: 0, coverLeft: "-163.54%" },
};

export interface SocialLinkItem {
  name: string;
  href: string;
  iconSrc: string;
  desktopIconClass: string;
  mobileIconClass: string;
}

/** Social icon links matching Figma's 4 circular #E0E600 hero buttons. */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    iconSrc: "/figma/icon-fb.svg",
    desktopIconClass: "h-[1.25cqw] w-[1.25cqw]",
    mobileIconClass: "h-5 w-5",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    iconSrc: "/figma/icon-ig.svg",
    desktopIconClass: "h-[0.94cqw] w-[0.94cqw]",
    mobileIconClass: "h-4 w-4",
  },
  {
    name: "X",
    href: "https://x.com",
    iconSrc: "/figma/icon-x.svg",
    desktopIconClass: "h-[0.94cqw] w-[0.94cqw]",
    mobileIconClass: "h-4 w-4",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    iconSrc: "/figma/icon-in.svg",
    desktopIconClass: "h-[1.25cqw] w-[1.25cqw]",
    mobileIconClass: "h-5 w-5",
  },
];
