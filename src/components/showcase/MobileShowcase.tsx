"use client";

import React from "react";
import {
  FlavorId,
  NITRO_FLAVORS,
  NavTarget,
  NitroFlavor,
  ShowcaseStage,
} from "@/data/flavors";
import { MobileNavbar } from "@/components/Navbar";
import { FigmaCan } from "@/components/FigmaCan";
import { SocialLinksRow } from "@/components/showcase/SocialLinksRow";

interface MobileShowcaseProps {
  stage: ShowcaseStage;
  cartCount: number;
  onAdvanceStage: () => void;
  onGoToStage: (stage: ShowcaseStage) => void;
  onNavigate: (target: NavTarget) => void;
  onOpenCart: () => void;
  onAddFlavorToCart: (flavorId: FlavorId) => void;
}

interface MobileFlavorCardProps {
  flavor: NitroFlavor;
  sizeVariant: "tablet" | "mobile-featured" | "mobile-side";
  onAddFlavorToCart: (flavorId: FlavorId) => void;
}

/**
 * Shared clickable flavor card used across the tablet 5-can pyramid,
 * mobile featured flagship, and mobile 2x2 side flavor grid.
 */
function MobileFlavorCard({
  flavor,
  sizeVariant,
  onAddFlavorToCart,
}: MobileFlavorCardProps) {
  const canHeightClass =
    sizeVariant === "tablet"
      ? flavor.tier === "center"
        ? "h-[310px] md:h-[380px]"
        : flavor.tier === "medium"
        ? "h-[245px] md:h-[300px]"
        : "h-[205px] md:h-[250px]"
      : sizeVariant === "mobile-featured"
      ? "h-[240px]"
      : "h-[175px]";

  const titleHeightClass =
    sizeVariant === "mobile-featured"
      ? "h-4"
      : sizeVariant === "tablet"
      ? "h-3.5"
      : "h-3";

  const priceSizeClass =
    sizeVariant === "mobile-featured"
      ? "text-lg"
      : sizeVariant === "tablet"
      ? "text-base"
      : "text-sm";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onAddFlavorToCart(flavor.id);
      }}
      className={`flex cursor-pointer flex-col items-center focus:outline-none ${
        sizeVariant === "tablet" ? "flex-1 max-w-[175px]" : ""
      }`}
    >
      <div className={`relative z-20 flex items-end justify-center ${canHeightClass}`}>
        <FigmaCan
          alt={flavor.name}
          variant={flavor.tier}
          hueColor={flavor.hueColor}
          showHighlight
          className="h-full w-auto"
        />
      </div>

      {/* Floor disc sits behind z-20 can base with slight negative top overlap */}
      {flavor.featured ? (
        <div
          className={`relative z-10 -mt-2.5 h-5 ${
            sizeVariant === "mobile-featured" ? "w-36" : "w-32"
          }`}
        >
          <img
            src={flavor.floorSvg}
            alt=""
            draggable={false}
            className="absolute inset-[-65%_-11%_-85%_-11%] h-[250%] w-[122%] max-w-none select-none"
          />
        </div>
      ) : (
        <img
          src={flavor.floorSvg}
          alt=""
          draggable={false}
          className={`relative z-10 ${
            sizeVariant === "tablet" ? "-mt-2.5 h-4" : "-mt-2 h-3.5"
          } w-24 select-none`}
        />
      )}

      <div
        className={`flex flex-col items-center text-center leading-[1.5] ${
          sizeVariant === "tablet" ? "mt-3" : sizeVariant === "mobile-featured" ? "mt-2.5" : "mt-2"
        }`}
      >
        <img
          src={flavor.titleSvg}
          alt={flavor.name}
          draggable={false}
          className={`${titleHeightClass} w-auto select-none`}
        />
        <p
          className={`mt-0.5 font-normal text-[#ffffff94] ${
            sizeVariant === "mobile-side" ? "text-[11px]" : "text-xs"
          }`}
        >
          {flavor.intensity}
        </p>
        <p className={`mt-0.5 font-extrabold text-white ${priceSizeClass}`}>
          {flavor.priceLabel}
        </p>
      </div>
    </button>
  );
}

/**
 * Responsive mobile and tablet (`< lg`) showcase preserving Figma's visual assets
 * and layout purity across Stage 0 (Hero), Stage 1 (Since 2002), and Stage 2 (Lineup).
 */
export function MobileShowcase({
  stage,
  cartCount,
  onAdvanceStage,
  onGoToStage,
  onNavigate,
  onOpenCart,
  onAddFlavorToCart,
}: MobileShowcaseProps) {
  const centerFlavor = NITRO_FLAVORS[2];
  const sideFlavors = NITRO_FLAVORS.filter((f) => f.id !== "green");

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between lg:hidden">
      <MobileNavbar
        cartCount={cartCount}
        onNavigate={onNavigate}
        onOpenCart={onOpenCart}
      />

      <main
        onClick={onAdvanceStage}
        className="relative mx-auto flex w-full max-w-5xl flex-1 cursor-pointer flex-col justify-between px-5 pb-7 pt-2 sm:px-8"
      >
        {stage === 0 && (
          <section
            aria-label="NITRO Hero Showcase"
            className="flex flex-1 flex-col justify-between gap-6 py-2"
          >
            <div className="relative my-auto flex flex-col items-center justify-center py-6">
              <img
                src="/figma/nitro-wordmark.svg"
                alt="NITRO Display Wordmark"
                draggable={false}
                className="pointer-events-none h-auto w-[92vw] max-w-[780px] select-none"
              />
              <div className="absolute z-20 flex w-[68vw] max-w-[440px] items-center justify-center sm:w-[58vw]">
                <div className="w-[37.93%] rotate-90">
                  <FigmaCan
                    alt="NITRO Zero Sugar Lime Energy Can"
                    variant="hero"
                    hueColor={null}
                    coverLeft="-27.57%"
                    showHighlight
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-30 flex flex-col items-center gap-5 md:grid md:grid-cols-3 md:items-center"
            >
              <p className="order-3 max-w-[360px] text-center text-xs font-normal uppercase leading-[1.5] text-white md:order-1 md:text-left">
                Zero sugar high-intensity energy drinks. Fuel your focus, ignite every moment.
              </p>

              <div className="order-1 flex items-center justify-center gap-4 md:order-2">
                <button
                  type="button"
                  onClick={() => onAddFlavorToCart("green")}
                  className="cursor-pointer rounded-none bg-white px-7 py-2.5 text-sm font-medium text-black transition-colors hover:bg-[#E0E600] active:scale-95"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={() => onGoToStage(1)}
                  className="cursor-pointer rounded-none border border-white bg-transparent px-7 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600] active:scale-95"
                >
                  More info
                </button>
              </div>

              <SocialLinksRow variant="mobile" className="order-2 md:order-3" />
            </div>
          </section>
        )}

        {stage === 1 && (
          <section
            aria-label="NITRO Heritage Since 2002"
            className="relative my-auto flex flex-1 flex-col items-center justify-center gap-6 py-4 md:flex-row md:gap-8"
          >
            <div className="relative flex w-full max-w-[360px] items-center justify-center md:w-1/2 md:max-w-[440px]">
              <div className="aspect-[884/920] w-full overflow-hidden rounded-[28px] bg-white sm:rounded-[36px]">
                <img
                  src="/figma/soccer-hero.png"
                  alt="Football athlete in monochrome intensity"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-[-6%] top-1/2 z-20 flex -translate-y-1/2 items-center justify-center md:inset-x-[-18%] md:left-[18%] md:w-[115%]">
                <div className="w-[34%] rotate-90">
                  <FigmaCan
                    alt="NITRO Oversized Can"
                    variant="oversized"
                    hueColor={null}
                    coverLeft="-295.31%"
                    showHighlight
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-30 flex w-full max-w-[280px] items-center justify-center sm:max-w-[330px] md:w-1/2 md:max-w-[360px]">
              <img
                src="/figma/since-2002.svg"
                alt="Since 2002 Producing"
                draggable={false}
                className="h-auto w-full select-none"
              />
            </div>
          </section>
        )}

        {stage === 2 && (
          <section
            aria-label="NITRO 5-Flavor Product Lineup"
            className="my-auto flex flex-1 flex-col items-center justify-center py-4"
          >
            {/* Tablet (sm..md): Full 5-can pyramid matching desktop proportions */}
            <div className="hidden w-full items-end justify-center gap-4 sm:flex">
              {NITRO_FLAVORS.map((flavor) => (
                <MobileFlavorCard
                  key={flavor.id}
                  flavor={flavor}
                  sizeVariant="tablet"
                  onAddFlavorToCart={onAddFlavorToCart}
                />
              ))}
            </div>

            {/* Mobile (< sm): Featured flagship above 2x2 side lineup */}
            <div className="flex w-full flex-col items-center gap-7 sm:hidden">
              <MobileFlavorCard
                flavor={centerFlavor}
                sizeVariant="mobile-featured"
                onAddFlavorToCart={onAddFlavorToCart}
              />

              <div className="grid w-full grid-cols-2 gap-x-4 gap-y-6">
                {sideFlavors.map((flavor) => (
                  <MobileFlavorCard
                    key={flavor.id}
                    flavor={flavor}
                    sizeVariant="mobile-side"
                    onAddFlavorToCart={onAddFlavorToCart}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
