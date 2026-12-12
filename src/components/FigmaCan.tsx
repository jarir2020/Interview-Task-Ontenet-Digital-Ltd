"use client";

import React, { memo } from "react";
import { motion, type Transition } from "framer-motion";

export type FigmaCanVariant = "hero" | "oversized" | "center" | "medium" | "small";

interface CanHighlight {
  left: number;
  top: number;
  width: number;
  height: number;
  imageInset: string;
}

interface CanVariantAssets {
  maskSrc: string;
  highlightSrc: string;
  coverLeft: string;
  highlight: CanHighlight;
}

// Central cans (hero/oversized/center) share the 896x339.86 shadow geometry;
// negative top aligns Ellipse 1 along the rim/underside once rotated 90deg.
const centralHighlight: CanHighlight = {
  left: 75.4115,
  top: -6.25,
  width: 26.0542,
  height: 102.1205,
  imageInset: "-98.57% -9.54%",
};

// Side cans (medium/small) use the tighter 522/442 shadow geometry in Stage 2.
const sideHighlight: CanHighlight = {
  left: 88.3621,
  top: -6.2433,
  width: 26.0776,
  height: 111.2589,
  imageInset: "-98.48% -8.76%",
};

const CAN_VARIANTS: Record<FigmaCanVariant, CanVariantAssets> = {
  hero: {
    maskSrc: "/figma/can-mask-stage-001.png",
    highlightSrc: "/figma/can-glint-stage-001.svg",
    coverLeft: "-27.57%",
    highlight: centralHighlight,
  },
  oversized: {
    maskSrc: "/figma/can-mask-stage-002.png",
    highlightSrc: "/figma/can-glint-stage-002.svg",
    coverLeft: "-295.31%",
    highlight: centralHighlight,
  },
  center: {
    maskSrc: "/figma/mask-center-can.png",
    highlightSrc: "/figma/ellipse-can-shadow.svg",
    coverLeft: "-163.54%",
    highlight: centralHighlight,
  },
  medium: {
    maskSrc: "/figma/mask-medium-can.png",
    highlightSrc: "/figma/can-glint-medium.svg",
    coverLeft: "-166.16%",
    highlight: sideHighlight,
  },
  small: {
    maskSrc: "/figma/mask-small-can.png",
    highlightSrc: "/figma/can-glint-small.svg",
    coverLeft: "-166.16%",
    highlight: sideHighlight,
  },
};

interface FigmaCanProps {
  alt: string;
  variant?: FigmaCanVariant;
  hueColor?: string | null;
  coverLeft?: string;
  coverTransition?: Transition;
  showHighlight?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

/**
 * Rebuilds the can from Figma's body, masked wrap, hue tint, and size-specific
 * highlight layers. Each preset maps to the exact mask and reflection asset
 * used by its Figma artboard.
 */
export const FigmaCan = memo(function FigmaCan({
  alt,
  variant = "center",
  hueColor = null,
  coverLeft,
  coverTransition,
  showHighlight = true,
  className = "",
  onClick,
}: FigmaCanProps) {
  const assets = CAN_VARIANTS[variant];
  const resolvedCoverLeft = coverLeft ?? assets.coverLeft;
  const highlightWidthCqw = (assets.highlight.height * 1160) / 440;

  return (
    <div
      onClick={onClick}
      className={`[container-type:inline-size] relative aspect-[440/1160] select-none ${className}`}
    >
      {showHighlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex items-center justify-center"
          style={{
            left: `${assets.highlight.left}%`,
            top: `${assets.highlight.top}%`,
            width: `${assets.highlight.width}%`,
            height: `${assets.highlight.height}%`,
          }}
        >
          <div
            className="relative flex-none -rotate-90"
            style={{
              width: `${highlightWidthCqw}cqw`,
              height: `${assets.highlight.width}cqw`,
            }}
          >
            <div className="absolute" style={{ inset: assets.highlight.imageInset }}>
              <img
                src={assets.highlightSrc}
                alt=""
                draggable={false}
                decoding="async"
                className="block h-full w-full max-w-none select-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Isolate blend stack so color-burn blends strictly against can-body.png */}
      <div className="relative h-full w-full [isolation:isolate]">
        <img
          src="/figma/can-body.png"
          alt={alt}
          draggable={false}
          decoding="async"
          className="pointer-events-none absolute inset-0 block h-full w-full select-none object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 select-none overflow-hidden"
          style={{
            mixBlendMode: "color-burn",
            WebkitMaskImage: `url('${assets.maskSrc}')`,
            maskImage: `url('${assets.maskSrc}')`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        >
          {/* Nested isolate ensures hue tint recolors only saturated wrap pixels before color-burn */}
          <motion.div
            initial={false}
            animate={{ left: resolvedCoverLeft }}
            transition={coverTransition}
            className="absolute top-[1.73%] h-[98.27%] w-[432.21%] [isolation:isolate]"
          >
            <img
              src="/figma/can-wrap.jpg"
              alt=""
              draggable={false}
              decoding="async"
              className="block h-full w-full max-w-none select-none object-cover"
            />
            {hueColor && (
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: hueColor,
                  mixBlendMode: "hue",
                }}
              />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
});
