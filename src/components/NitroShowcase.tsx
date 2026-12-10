"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FlavorId,
  NITRO_FLAVORS,
  NavTarget,
  ShowcaseStage,
} from "@/data/flavors";
import { DesktopFigmaNavbar, MobileNavbar } from "@/components/Navbar";
import { FigmaCan } from "@/components/FigmaCan";
import {
  CartItem,
  ContactModal,
  GalleryModal,
  PackCartDrawer,
} from "@/components/DrawersAndModals";

const FIGMA_TRANSITION = {
  duration: 2.3,
  ease: [0.42, 0, 0.58, 1] as const,
};

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    iconSrc: "/figma/icon-fb.svg",
    iconClass: "h-[1.25cqw] w-[1.25cqw]",
    mobileIconClass: "h-5 w-5",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    iconSrc: "/figma/icon-ig.svg",
    iconClass: "h-[0.94cqw] w-[0.94cqw]",
    mobileIconClass: "h-4 w-4",
  },
  {
    name: "X",
    href: "https://x.com",
    iconSrc: "/figma/icon-x.svg",
    iconClass: "h-[0.94cqw] w-[0.94cqw]",
    mobileIconClass: "h-4 w-4",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    iconSrc: "/figma/icon-in.svg",
    iconClass: "h-[1.25cqw] w-[1.25cqw]",
    mobileIconClass: "h-5 w-5",
  },
];

export function NitroShowcase() {
  const [stage, setStage] = useState<ShowcaseStage>(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const wheelLockUntil = useRef<number>(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.qty, 0),
    [cartItems]
  );

  const goToStage = useCallback((next: ShowcaseStage) => {
    setStage(next);
  }, []);

  const advanceStage = useCallback(() => {
    setStage((prev) => ((prev + 1) % 3) as ShowcaseStage);
  }, []);

  const stepStage = useCallback((delta: 1 | -1) => {
    setStage((prev) => Math.min(2, Math.max(0, prev + delta)) as ShowcaseStage);
  }, []);

  const handleNavigate = useCallback(
    (target: NavTarget) => {
      if (target === "home") goToStage(0);
      else if (target === "about") goToStage(1);
      else if (target === "shop") goToStage(2);
      else if (target === "gallery") setGalleryOpen(true);
      else if (target === "contact") setContactOpen(true);
    },
    [goToStage]
  );

  const addFlavorToCart = useCallback((flavorId: FlavorId) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.flavorId === flavorId);
      if (existing) {
        return prev.map((i) =>
          i.flavorId === flavorId ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { flavorId, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const updateCartQty = useCallback((flavorId: FlavorId, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.flavorId === flavorId ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  }, []);

  const anyOverlayOpen = cartOpen || galleryOpen || contactOpen;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (anyOverlayOpen) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        stepStage(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        stepStage(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anyOverlayOpen, stepStage]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (anyOverlayOpen || window.innerWidth < 1024) return;
      const now = Date.now();
      if (now < wheelLockUntil.current) return;
      if (Math.abs(e.deltaY) < 28) return;

      if (e.deltaY > 0 && stage < 2) {
        wheelLockUntil.current = now + 900;
        stepStage(1);
      } else if (e.deltaY < 0 && stage > 0) {
        wheelLockUntil.current = now + 900;
        stepStage(-1);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [anyOverlayOpen, stage, stepStage]);

  const centerFlavor = NITRO_FLAVORS[2];
  const sideFlavors = NITRO_FLAVORS.filter((f) => f.id !== "green");

  const centerCanState =
    stage === 0
      ? { top: "44.438%", scale: 1.3244, rotate: 90, coverLeft: "-27.57%" }
      : stage === 1
      ? { top: "52.004%", scale: 2.1994, rotate: 90, coverLeft: "-295.31%" }
      : { top: "49.296%", scale: 1, rotate: 0, coverLeft: "-163.54%" };

  return (
    <div
      onTouchStart={(e) => {
        touchStart.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }}
      onTouchEnd={(e) => {
        if (!touchStart.current || anyOverlayOpen) return;
        const dx = e.changedTouches[0].clientX - touchStart.current.x;
        const dy = e.changedTouches[0].clientY - touchStart.current.y;
        touchStart.current = null;

        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepStage(dx < 0 ? 1 : -1);
        }
      }}
      className="relative min-h-dvh w-full bg-black"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 nitro-stage-bg"
      />
      {/* =====================================================================
          DESKTOP (lg+): 1:1 Figma 1920x1098 Artboard & 2.3s Smart Animate
         ===================================================================== */}
      <div className="relative z-10 hidden h-dvh w-full items-center justify-center overflow-hidden lg:flex">
        <div
          onClick={advanceStage}
          role="region"
          aria-label="NITRO Interactive Showcase"
          className="figma-artboard relative flex-none cursor-pointer overflow-hidden"
        >
          {/* Persistent Navigation Bar (1:6 / 1:85 / 1:183) */}
          <div onClick={(e) => e.stopPropagation()}>
            <DesktopFigmaNavbar
              cartCount={cartCount}
              onNavigate={handleNavigate}
              onOpenCart={() => setCartOpen(true)}
            />
          </div>

          {/* 001 Giant Wordmark "NiTRO" (1:5) */}
          <motion.div
            initial={false}
            animate={{
              top: stage === 0 ? "27.243%" : "-70.207%",
            }}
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

          {/* 002 Monochrome Soccer Athlete Card (1:46 -> 1:77 -> 1:174) */}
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

          {/* 001 Bottom Left Subtext (1:39) */}
          <motion.p
            initial={false}
            animate={{
              top: stage === 0 ? "81.2386%" : "-16.2113%",
            }}
            transition={FIGMA_TRANSITION}
            aria-hidden={stage !== 0}
            className={`absolute left-[4.5833%] z-30 w-[24.1667%] text-[max(11px,0.8333cqw)] font-normal uppercase leading-[1.5] text-white ${
              stage === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            Zero sugar high-intensity energy drinks. Fuel your focus, ignite every moment.
          </motion.p>

          {/* 001 Bottom Center CTA Buttons (1:16) */}
          <motion.div
            initial={false}
            animate={{
              top: stage === 0 ? "81.7851%" : "-37.9781%",
            }}
            transition={FIGMA_TRANSITION}
            onClick={(e) => e.stopPropagation()}
            aria-hidden={stage !== 0}
            className={`absolute left-1/2 z-30 flex h-[4.0073%] -translate-x-1/2 items-center gap-[1.7188cqw] ${
              stage === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <button
              type="button"
              onClick={() => addFlavorToCart("green")}
              className="flex h-full cursor-pointer items-center justify-center rounded-none bg-white px-[2.3438cqw] text-[max(11px,0.8333cqw)] font-medium leading-[1.5] text-black transition-colors duration-200 hover:bg-[#E0E600] active:scale-95"
            >
              <span className="whitespace-nowrap">Buy Now</span>
            </button>
            <button
              type="button"
              onClick={() => goToStage(1)}
              className="flex h-full cursor-pointer items-center justify-center rounded-none border border-white bg-transparent px-[2.3438cqw] text-[max(11px,0.8333cqw)] font-medium leading-[1.5] text-white transition-colors duration-200 hover:border-[#E0E600] hover:text-[#E0E600] active:scale-95"
            >
              <span className="whitespace-nowrap">More info</span>
            </button>
          </motion.div>

          {/* 001 Bottom Right Social Media Icons (1:21) */}
          <motion.div
            initial={false}
            animate={{
              top: stage === 0 ? "81.4208%" : "-16.0291%",
            }}
            transition={FIGMA_TRANSITION}
            onClick={(e) => e.stopPropagation()}
            aria-hidden={stage !== 0}
            className={`absolute right-[4.5313%] z-30 flex items-center gap-[1.6667cqw] ${
              stage === 0 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.name}
                className="flex h-[2.1875cqw] w-[2.1875cqw] items-center justify-center rounded-full border border-[#E0E600] transition-transform duration-200 hover:scale-110 hover:bg-[#E0E600]/15"
              >
                <img
                  src={soc.iconSrc}
                  alt=""
                  draggable={false}
                  className={`${soc.iconClass} object-contain select-none`}
                />
              </a>
            ))}
          </motion.div>

          {/* 003 Center Flagship Floor Glow Ellipse 6 (1:96 -> 1:176) */}
          <motion.div
            initial={false}
            animate={{
              top:
                stage === 2
                  ? `${centerFlavor.figma.floorTopPct}%`
                  : `${centerFlavor.figma.floorTopPct + 97.541}%`,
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
            <div className="absolute inset-[-64.75%_-11.28%_-84.75%_-11.28%]">
              <img
                src={centerFlavor.floorSvg}
                alt=""
                draggable={false}
                className="block h-full w-full max-w-none select-none"
              />
            </div>
          </motion.div>

          {/* Shared Center Animated Can (1:40 -> 1:79 -> 1:177) */}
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
                addFlavorToCart("green");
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

          {/* 002 Right Hero Tagline "SiNCE 2002 PRODUCING" (1:47 -> 1:95 -> 1:193) */}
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

          {/* 003 4 Side Cans & Floor Shadows sliding up from below (002 -> 003) */}
          {sideFlavors.map((flavor) => (
            <React.Fragment key={flavor.id}>
              {/* Floor Ellipse */}
              <motion.div
                initial={false}
                animate={{
                  top:
                    stage === 2
                      ? `${flavor.figma.floorTopPct}%`
                      : `${flavor.figma.floorTopPct + 97.541}%`,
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

              {/* Side Can */}
              <motion.div
                initial={false}
                animate={{
                  top:
                    stage === 2
                      ? `${flavor.figma.canTopPct}%`
                      : `${flavor.figma.canTopPct + 97.541}%`,
                }}
                transition={FIGMA_TRANSITION}
                onClick={(e) => {
                  if (stage === 2) {
                    e.stopPropagation();
                    addFlavorToCart(flavor.id);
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

          {/* 003 All 5 Product Info Labels (1:194, 1:199, 1:204, 1:209, 1:214) */}
          {NITRO_FLAVORS.map((flavor) => (
            <motion.button
              key={`info-${flavor.id}`}
              type="button"
              initial={false}
              animate={{
                top:
                  stage === 2
                    ? `${flavor.figma.infoTopPct}%`
                    : `${flavor.figma.infoTopPct + 97.541}%`,
              }}
              transition={FIGMA_TRANSITION}
              onClick={(e) => {
                if (stage === 2) {
                  e.stopPropagation();
                  addFlavorToCart(flavor.id);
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

      {/* =====================================================================
          MOBILE & TABLET (< lg): Responsive Adaptation Preserving Pure Figma Look
         ===================================================================== */}
      <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between lg:hidden">
        <MobileNavbar
          cartCount={cartCount}
          onNavigate={handleNavigate}
          onOpenCart={() => setCartOpen(true)}
        />

        <main
          onClick={advanceStage}
          className="relative mx-auto flex w-full max-w-5xl flex-1 cursor-pointer flex-col justify-between px-5 pb-7 pt-2 sm:px-8"
        >
          {/* MOBILE/TABLET STAGE 0: HERO */}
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
                    onClick={() => addFlavorToCart("green")}
                    className="cursor-pointer rounded-none bg-white px-7 py-2.5 text-sm font-medium text-black transition-colors hover:bg-[#E0E600] active:scale-95"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStage(1)}
                    className="cursor-pointer rounded-none border border-white bg-transparent px-7 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600] active:scale-95"
                  >
                    More info
                  </button>
                </div>

                <div className="order-2 flex items-center justify-center gap-5 md:order-3 md:justify-end">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={soc.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E0E600] transition-transform hover:scale-110 hover:bg-[#E0E600]/15"
                    >
                      <img
                        src={soc.iconSrc}
                        alt=""
                        draggable={false}
                        className={`${soc.mobileIconClass} object-contain select-none`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* MOBILE/TABLET STAGE 1: SINCE 2002 PRODUCING */}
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

          {/* MOBILE/TABLET STAGE 2: 5-FLAVOR LINEUP */}
          {stage === 2 && (
            <section
              aria-label="NITRO 5-Flavor Product Lineup"
              className="my-auto flex flex-1 flex-col items-center justify-center py-4"
            >
              {/* Tablet (sm..md): Full 5-can pyramid matching Figma */}
              <div className="hidden w-full items-end justify-center gap-4 sm:flex">
                {NITRO_FLAVORS.map((flavor) => {
                  const heightClass =
                    flavor.tier === "center"
                      ? "h-[310px] md:h-[380px]"
                      : flavor.tier === "medium"
                      ? "h-[245px] md:h-[300px]"
                      : "h-[205px] md:h-[250px]";
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addFlavorToCart(flavor.id);
                      }}
                      className="flex flex-1 max-w-[175px] cursor-pointer flex-col items-center focus:outline-none"
                    >
                      <div className={`relative z-20 flex items-end justify-center ${heightClass}`}>
                        <FigmaCan
                          alt={flavor.name}
                          variant={flavor.tier}
                          hueColor={flavor.hueColor}
                          showHighlight
                          className="h-full w-auto"
                        />
                      </div>

                      <div className="relative z-10 -mt-2.5 flex w-full justify-center">
                        {flavor.featured ? (
                          <div className="relative h-5 w-32">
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
                            className="h-4 w-24 select-none"
                          />
                        )}
                      </div>

                      <div className="mt-3 flex flex-col items-center text-center leading-[1.5]">
                        <img
                          src={flavor.titleSvg}
                          alt={flavor.name}
                          draggable={false}
                          className="h-3.5 w-auto select-none"
                        />
                        <p className="mt-0.5 text-xs font-normal text-[#ffffff94]">
                          {flavor.intensity}
                        </p>
                        <p className="mt-0.5 text-base font-extrabold text-white">
                          {flavor.priceLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile (< sm): Featured Nitro Green + 4 Side Flavors Grid */}
              <div className="flex w-full flex-col items-center gap-7 sm:hidden">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addFlavorToCart("green");
                  }}
                  className="flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  <FigmaCan
                    alt={centerFlavor.name}
                    variant="center"
                    hueColor={null}
                    showHighlight
                    className="relative z-20 h-[240px] w-auto"
                  />
                  <div className="relative z-10 -mt-2.5 h-5 w-36">
                    <img
                      src={centerFlavor.floorSvg}
                      alt=""
                      draggable={false}
                      className="absolute inset-[-65%_-11%_-85%_-11%] h-[250%] w-[122%] max-w-none select-none"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-col items-center text-center leading-[1.5]">
                    <img
                      src={centerFlavor.titleSvg}
                      alt={centerFlavor.name}
                      draggable={false}
                      className="h-4 w-auto select-none"
                    />
                    <p className="mt-0.5 text-xs font-normal text-[#ffffff94]">
                      {centerFlavor.intensity}
                    </p>
                    <p className="text-lg font-extrabold text-white">
                      {centerFlavor.priceLabel}
                    </p>
                  </div>
                </button>

                <div className="grid w-full grid-cols-2 gap-x-4 gap-y-6">
                  {sideFlavors.map((flavor) => (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addFlavorToCart(flavor.id);
                      }}
                      className="flex cursor-pointer flex-col items-center focus:outline-none"
                    >
                      <FigmaCan
                        alt={flavor.name}
                        variant={flavor.tier}
                        hueColor={flavor.hueColor}
                        showHighlight
                        className="relative z-20 h-[175px] w-auto"
                      />
                      <img
                        src={flavor.floorSvg}
                        alt=""
                        draggable={false}
                        className="relative z-10 -mt-2 h-3.5 w-24 select-none"
                      />
                      <div className="mt-2 flex flex-col items-center text-center leading-[1.5]">
                        <img
                          src={flavor.titleSvg}
                          alt={flavor.name}
                          draggable={false}
                          className="h-3 w-auto select-none"
                        />
                        <p className="mt-0.5 text-[11px] font-normal text-[#ffffff94]">
                          {flavor.intensity}
                        </p>
                        <p className="text-sm font-extrabold text-white">
                          {flavor.priceLabel}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Overlays */}
      <PackCartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onAddFlavor={addFlavorToCart}
        onClear={() => setCartItems([])}
      />

      <GalleryModal
        open={galleryOpen}
        activeStage={stage}
        onClose={() => setGalleryOpen(false)}
        onJumpToStage={goToStage}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
