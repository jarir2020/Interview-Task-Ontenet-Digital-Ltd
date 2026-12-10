"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FlavorId,
  NITRO_FLAVORS,
  NavTarget,
  ShowcaseStage,
} from "@/data/flavors";
import { DesktopFigmaNavbar } from "@/components/Navbar";
import { FigmaCan } from "@/components/FigmaCan";
import {
  CENTER_CAN_STATES,
  FIGMA_TRANSITION,
  OFF_CANVAS_DROP_PCT,
} from "@/components/showcase/constants";
import { SocialLinksRow } from "@/components/showcase/SocialLinksRow";

interface DesktopArtboardProps {
  stage: ShowcaseStage;
  cartCount: number;
  onAdvanceStage: () => void;
  onGoToStage: (stage: ShowcaseStage) => void;
  onNavigate: (target: NavTarget) => void;
  onOpenCart: () => void;
  onAddFlavorToCart: (flavorId: FlavorId) => void;
}

/**
 * Desktop (`lg+`) 1920x1098 container-scaled Figma artboard.
 * All three scenes live in one continuous coordinate space so transitions
 * reproduce Figma's 2.3s Smart Animate off-canvas slides and cylindrical wrap spin.
 */
export function DesktopArtboard({
  stage,
  cartCount,
  onAdvanceStage,
  onGoToStage,
  onNavigate,
  onOpenCart,
  onAddFlavorToCart,
}: DesktopArtboardProps) {
  const centerFlavor = NITRO_FLAVORS[2];
  const sideFlavors = NITRO_FLAVORS.filter((f) => f.id !== "green");
  const centerCanState = CENTER_CAN_STATES[stage];

  return (
    <div className="relative z-10 hidden h-dvh w-full items-center justify-center overflow-hidden lg:flex">
      <div
        onClick={onAdvanceStage}
        role="region"
        aria-label="NITRO Interactive Showcase"
        className="figma-artboard relative flex-none cursor-pointer overflow-hidden"
      >
        {/* Stop propagation so navbar clicks never trigger full-stage advance */}
        <div onClick={(e) => e.stopPropagation()}>
          <DesktopFigmaNavbar
            cartCount={cartCount}
            onNavigate={onNavigate}
            onOpenCart={onOpenCart}
          />
        </div>

        {/* Stage 0 Giant "NiTRO" Wordmark — slides up off-canvas in Stages 1 & 2 */}
        <motion.div
          initial={false}
          animate={{ top: stage === 0 ? "27.243%" : "-70.207%" }}
          transition={FIGMA_TRANSITION}
          aria-hidden={stage !== 0}
          className="pointer-events-none absolute left-[5.676%] z-10 h-[36.248%] w-[91.667%] select-none"
        >
          <img
            src="/figma/nitro-wordmark.svg"
            alt="NITRO Display Wordmark"
            draggable={false}
            className="block h-full w-full object-contain"
          />
        </motion.div>

        {/* Stage 1 Monochrome Soccer Athlete Card — enters from below, exits above */}
        <motion.div
          initial={false}
          animate={{
            top:
              stage === 0
                ? "118.488%"
                : stage === 1
                ? "11.111%"
                : "-107.559%",
          }}
          transition={FIGMA_TRANSITION}
          aria-hidden={stage !== 1}
          className="pointer-events-none absolute left-[3.3333%] z-10 h-[83.7887%] w-[46.0417%] overflow-hidden rounded-[2.0833cqw] bg-white select-none"
        >
          <img
            src="/figma/soccer-hero.png"
            alt="Football athlete in monochrome intensity"
            draggable={false}
            className="block h-full w-full object-cover"
          />
        </motion.div>

        {/* Stage 0 Bottom-Left Tagline Copy */}
        <motion.p
          initial={false}
          animate={{ top: stage === 0 ? "81.2386%" : "-16.2113%" }}
          transition={FIGMA_TRANSITION}
          aria-hidden={stage !== 0}
          className={`absolute left-[4.5833%] z-30 w-[24.1667%] text-[max(11px,0.8333cqw)] font-normal uppercase leading-[1.5] text-white ${
            stage === 0 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          Zero sugar high-intensity energy drinks. Fuel your focus, ignite every moment.
        </motion.p>

        {/* Stage 0 Bottom-Center Primary CTAs */}
        <motion.div
          initial={false}
          animate={{ top: stage === 0 ? "81.7851%" : "-37.9781%" }}
          transition={FIGMA_TRANSITION}
          onClick={(e) => e.stopPropagation()}
          aria-hidden={stage !== 0}
          className={`absolute left-1/2 z-30 flex h-[4.0073%] -translate-x-1/2 items-center gap-[1.7188cqw] ${
            stage === 0 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={() => onAddFlavorToCart("green")}
            className="flex h-full cursor-pointer items-center justify-center rounded-none bg-white px-[2.3438cqw] text-[max(11px,0.8333cqw)] font-medium leading-[1.5] text-black transition-colors duration-200 hover:bg-[#E0E600] active:scale-95"
          >
            <span className="whitespace-nowrap">Buy Now</span>
          </button>
          <button
            type="button"
            onClick={() => onGoToStage(1)}
            className="flex h-full cursor-pointer items-center justify-center rounded-none border border-white bg-transparent px-[2.3438cqw] text-[max(11px,0.8333cqw)] font-medium leading-[1.5] text-white transition-colors duration-200 hover:border-[#E0E600] hover:text-[#E0E600] active:scale-95"
          >
            <span className="whitespace-nowrap">More info</span>
          </button>
        </motion.div>

        {/* Stage 0 Bottom-Right Social Icons */}
        <motion.div
          initial={false}
          animate={{ top: stage === 0 ? "81.4208%" : "-16.0291%" }}
          transition={FIGMA_TRANSITION}
          onClick={(e) => e.stopPropagation()}
          aria-hidden={stage !== 0}
          className={`absolute right-[4.5313%] z-30 ${
            stage === 0 ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <SocialLinksRow variant="desktop" />
        </motion.div>

        {/* Stage 2 Flagship Neon Floor Glow (Ellipse 6) */}
        <motion.div
          initial={false}
          animate={{
            top:
              stage === 2
                ? `${centerFlavor.figma.floorTopPct}%`
                : `${centerFlavor.figma.floorTopPct + OFF_CANVAS_DROP_PCT}%`,
          }}
          transition={FIGMA_TRANSITION}
          aria-hidden="true"
          className="pointer-events-none absolute z-10"
          style={{
            left: `${centerFlavor.figma.floorLeftPct}%`,
            width: `${centerFlavor.figma.floorWidthPct}%`,
            height: `${centerFlavor.figma.floorHeightPct}%`,
          }}
        >
          {/* Negative inset accounts for SVG drop-shadow filter padding outside the ellipse */}
          <div className="absolute inset-[-64.75%_-11.28%_-84.75%_-11.28%]">
            <img
              src={centerFlavor.floorSvg}
              alt=""
              draggable={false}
              className="block h-full w-full max-w-none select-none"
            />
          </div>
        </motion.div>

        {/* Shared Center Animated Can — scales, rotates upright, and slides wrap texture */}
        <motion.div
          initial={false}
          animate={{
            top: centerCanState.top,
            scale: centerCanState.scale,
            rotate: centerCanState.rotate,
          }}
          transition={FIGMA_TRANSITION}
          style={{
            left: "50%",
            x: "-50%",
            y: "-50%",
          }}
          onClick={(e) => {
            if (stage === 2) {
              e.stopPropagation();
              onAddFlavorToCart("green");
            }
          }}
          className="absolute z-20 h-[61.6162%] w-[13.3657%] origin-center will-change-transform"
        >
          <FigmaCan
            alt="NITRO Zero Sugar Lime Energy Can"
            variant={stage === 0 ? "hero" : stage === 1 ? "oversized" : "center"}
            hueColor={null}
            coverLeft={centerCanState.coverLeft}
            coverTransition={FIGMA_TRANSITION}
            showHighlight
            className="h-full w-full"
          />
        </motion.div>

        {/* Stage 1 "SiNCE 2002 PROD UCING" Tagline — z-30 layers cleanly over can edge */}
        <motion.div
          initial={false}
          animate={{
            top:
              stage === 0
                ? "132.650%"
                : stage === 1
                ? "21.357%"
                : "-93.397%",
          }}
          transition={FIGMA_TRANSITION}
          aria-hidden={stage !== 1}
          className="pointer-events-none absolute left-[65.810%] z-30 h-[58.834%] w-[29.688%] select-none"
        >
          <img
            src="/figma/since-2002.svg"
            alt="Since 2002 Producing"
            draggable={false}
            className="block h-full w-full object-contain"
          />
        </motion.div>

        {/* Stage 2 Side Cans & Floor Discs — parked below artboard until Stage 2 */}
        {sideFlavors.map((flavor) => (
          <React.Fragment key={flavor.id}>
            <motion.div
              initial={false}
              animate={{
                top:
                  stage === 2
                    ? `${flavor.figma.floorTopPct}%`
                    : `${flavor.figma.floorTopPct + OFF_CANVAS_DROP_PCT}%`,
              }}
              transition={FIGMA_TRANSITION}
              aria-hidden="true"
              className="pointer-events-none absolute z-10"
              style={{
                left: `${flavor.figma.floorLeftPct}%`,
                width: `${flavor.figma.floorWidthPct}%`,
                height: `${flavor.figma.floorHeightPct}%`,
              }}
            >
              <img
                src={flavor.floorSvg}
                alt=""
                draggable={false}
                className="block h-full w-full max-w-none select-none"
              />
            </motion.div>

            <motion.div
              initial={false}
              animate={{
                top:
                  stage === 2
                    ? `${flavor.figma.canTopPct}%`
                    : `${flavor.figma.canTopPct + OFF_CANVAS_DROP_PCT}%`,
              }}
              transition={FIGMA_TRANSITION}
              onClick={(e) => {
                if (stage === 2) {
                  e.stopPropagation();
                  onAddFlavorToCart(flavor.id);
                }
              }}
              style={{
                left: `${flavor.figma.canLeftPct}%`,
                width: `${flavor.figma.canWidthPct}%`,
                height: `${flavor.figma.canHeightPct}%`,
              }}
              className={`absolute z-20 transition-transform duration-300 hover:-translate-y-2 ${
                stage === 2 ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
              }`}
            >
              <FigmaCan
                alt={flavor.name}
                variant={flavor.tier}
                hueColor={flavor.hueColor}
                showHighlight
                className="h-full w-full"
              />
            </motion.div>
          </React.Fragment>
        ))}

        {/* Stage 2 Product Info Blocks (Sakana Title SVGs + Intensity + Price) */}
        {NITRO_FLAVORS.map((flavor) => (
          <motion.button
            key={`info-${flavor.id}`}
            type="button"
            initial={false}
            animate={{
              top:
                stage === 2
                  ? `${flavor.figma.infoTopPct}%`
                  : `${flavor.figma.infoTopPct + OFF_CANVAS_DROP_PCT}%`,
            }}
            transition={FIGMA_TRANSITION}
            onClick={(e) => {
              if (stage === 2) {
                e.stopPropagation();
                onAddFlavorToCart(flavor.id);
              }
            }}
            aria-hidden={stage !== 2}
            style={{
              left: `${flavor.figma.infoLeftPct}%`,
              width: `${flavor.figma.infoWidthPct}%`,
            }}
            className={`absolute z-30 flex flex-col items-center gap-[0.1563cqw] text-center leading-[1.5] focus:outline-none ${
              stage === 2 ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
            }`}
          >
            <div className="flex w-full flex-col items-center">
              <div className="flex h-[1.875cqw] w-full items-center justify-center">
                <img
                  src={flavor.titleSvg}
                  alt={flavor.name}
                  draggable={false}
                  style={{ width: `${(flavor.titleWidth / 168) * 100}%` }}
                  className="h-auto select-none"
                />
              </div>
              <p className="w-full text-[max(10px,0.8854cqw)] font-normal text-[#ffffff94]">
                {flavor.intensity}
              </p>
            </div>
            <p className="w-full text-[max(12px,1.25cqw)] font-extrabold text-white">
              {flavor.priceLabel}
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
