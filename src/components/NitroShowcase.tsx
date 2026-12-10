"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  RotateCw,
  Sparkles,
} from "lucide-react";
import {
  FlavorId,
  NITRO_FLAVORS,
  NavTarget,
  SHOWCASE_STAGES,
  ShowcaseStage,
} from "@/data/flavors";
import { Navbar } from "@/components/Navbar";
import { InteractiveCan3D } from "@/components/InteractiveCan3D";
import {
  CartItem,
  ContactModal,
  GalleryModal,
  PackCartDrawer,
} from "@/components/DrawersAndModals";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    path: "M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5v3h3v8h3v-8h2.5l.5-3H11V7.5A1.5 1.5 0 0 1 12.5 6H15V3Z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 2A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 16.5 5h-9Zm9.25 1.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Z",
  },
  {
    name: "X",
    href: "https://x.com",
    path: "M4.5 4h3.2l4 5.5L16.3 4H19l-6 7.1L19.5 20h-3.2l-4.3-5.9L6.8 20H4.1l6.4-7.5L4.5 4Zm2.8 1.6 9.3 12.8h.9L8.2 5.6h-.9Z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    path: "M6.5 8.5v10h-3v-10h3ZM5 4.2a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Zm14.5 8.6v5.7h-3v-5.3c0-1.3-.5-2.2-1.7-2.2-.9 0-1.5.6-1.7 1.2-.1.2-.1.5-.1.8v5.5h-3s.04-9 0-10h3v1.4a3.1 3.1 0 0 1 2.8-1.6c2.1 0 3.7 1.4 3.7 4.5Z",
  },
];

export function NitroShowcase() {
  const [stage, setStage] = useState<ShowcaseStage>(0);
  const [prevStage, setPrevStage] = useState<ShowcaseStage>(0);
  const [selectedFlavorId, setSelectedFlavorId] = useState<FlavorId>("green");
  const [spinCounts, setSpinCounts] = useState<Record<FlavorId, number>>({
    eng: 0,
    red: 0,
    green: 0,
    sky: 0,
    blue: 0,
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { flavorId: "green", qty: 1 },
  ]);

  const wheelLockUntil = useRef<number>(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const selectedFlavor = useMemo(
    () => NITRO_FLAVORS.find((f) => f.id === selectedFlavorId) ?? NITRO_FLAVORS[2],
    [selectedFlavorId]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.qty, 0),
    [cartItems]
  );

  const goToStage = useCallback(
    (next: ShowcaseStage) => {
      setPrevStage(stage);
      setStage(next);
    },
    [stage]
  );

  const advanceStage = useCallback(() => {
    setPrevStage(stage);
    setStage(((stage + 1) % 3) as ShowcaseStage);
  }, [stage]);

  const stepStage = useCallback(
    (delta: 1 | -1) => {
      setPrevStage(stage);
      const next = Math.min(2, Math.max(0, stage + delta)) as ShowcaseStage;
      setStage(next);
    },
    [stage]
  );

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

  const triggerCanSpin = useCallback((flavorId: FlavorId) => {
    setSpinCounts((prev) => ({ ...prev, [flavorId]: prev[flavorId] + 1 }));
  }, []);

  const cycleMobileFlavor = useCallback(
    (dir: 1 | -1) => {
      const idx = NITRO_FLAVORS.findIndex((f) => f.id === selectedFlavorId);
      const nextIdx = (idx + dir + NITRO_FLAVORS.length) % NITRO_FLAVORS.length;
      setSelectedFlavorId(NITRO_FLAVORS[nextIdx].id);
    },
    [selectedFlavorId]
  );

  // Desktop keyboard & controlled wheel choreography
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
        wheelLockUntil.current = now + 700;
        stepStage(1);
      } else if (e.deltaY < 0 && stage > 0) {
        wheelLockUntil.current = now + 700;
        stepStage(-1);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [anyOverlayOpen, stage, stepStage]);

  const activeAccentHex = stage === 2 ? selectedFlavor.accentHex : "#E0E600";
  const activeGlowRgba =
    stage === 2 ? selectedFlavor.glowRgba : "rgba(224, 230, 0, 0.14)";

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
          if (stage === 2 && window.innerWidth < 1024) {
            cycleMobileFlavor(dx < 0 ? 1 : -1);
          } else {
            stepStage(dx < 0 ? 1 : -1);
          }
        }
      }}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-hidden nitro-stage-bg"
    >
      {/* Dynamic Studio Aura Backdrop */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(circle at 50% 48%, ${activeGlowRgba} 0%, rgba(16,16,16,0) 58%)`,
        }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none fixed inset-0 z-0"
      />

      <Navbar
        activeStage={stage}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main 3-Stage Choreography */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1640px] flex-1 flex-col justify-center px-5 pb-3 pt-1 sm:px-8 lg:px-14">
        <AnimatePresence mode="wait">
          {/* STAGE 0: HERO (Energy Drink 001) */}
          {stage === 0 && (
            <motion.section
              key="stage-hero"
              aria-label="NITRO Hero Showcase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              onClick={advanceStage}
              className="relative flex flex-1 cursor-pointer flex-col justify-between py-2"
            >
              {/* Giant NITRO Wordmark + Floating 3D Horizontal Can */}
              <div className="relative my-auto flex flex-col items-center justify-center py-4 sm:py-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.07 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none relative w-[94vw] max-w-[1380px] select-none"
                >
                  <Image
                    src="/images/nitro-wordmark.png"
                    alt="NITRO Display Wordmark"
                    width={1760}
                    height={398}
                    priority
                    className="h-auto w-full object-contain opacity-95 drop-shadow-[0_18px_40px_rgba(125,128,0,0.18)]"
                  />
                </motion.div>

                <motion.div
                  initial={{
                    opacity: prevStage === 2 ? 0 : 1,
                    scale: prevStage === 1 ? 1.18 : 0.9,
                    x: prevStage === 1 ? -60 : 0,
                    rotate: prevStage === 2 ? -90 : 0,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    rotate: 0,
                  }}
                  exit={{
                    scale: 1.12,
                    x: -36,
                    opacity: 0.4,
                    transition: { duration: 0.45 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 115,
                    damping: 18,
                    mass: 0.9,
                  }}
                  className="absolute z-20 w-[62vw] max-w-[740px] sm:w-[60vw] md:w-[54vw] lg:w-[45vw]"
                >
                  <InteractiveCan3D
                    src="/images/can-hero-clean.png"
                    alt="NITRO Zero Sugar Lime Energy Can"
                    width={892}
                    height={338}
                    priority
                    isHorizontal
                    accentHex="#E0E600"
                    imageClassName="!w-full !h-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      advanceStage();
                    }}
                  />
                </motion.div>
              </div>

              {/* Hero Bottom Row matching Figma 001 symmetry */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative z-30 mt-3 grid grid-cols-1 items-center gap-5 md:grid-cols-3"
              >
                <p className="order-3 mx-auto max-w-[350px] text-center text-[11px] font-light uppercase leading-relaxed tracking-[0.14em] text-white/75 md:order-1 md:mx-0 md:text-left sm:text-xs">
                  Zero sugar high-intensity energy engineered for explosive focus,
                  electrolyte velocity, and relentless endurance.
                </p>

                <div className="order-1 flex flex-wrap items-center justify-center gap-3.5 md:order-2">
                  <button
                    type="button"
                    onClick={() => addFlavorToCart("green")}
                    className="min-w-[132px] cursor-pointer rounded-[2px] bg-white px-7 py-2.5 text-xs font-semibold tracking-wide text-black transition-all duration-200 hover:bg-[#E0E600] active:scale-95 sm:text-sm"
                  >
                    Buy Now
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStage(1)}
                    className="min-w-[132px] cursor-pointer rounded-[2px] border border-white/45 bg-transparent px-7 py-2.5 text-xs font-medium tracking-wide text-white transition-all duration-200 hover:border-[#E0E600] hover:text-[#E0E600] active:scale-95 sm:text-sm"
                  >
                    More info
                  </button>
                </div>

                <div className="order-2 flex items-center justify-center gap-3 md:order-3 md:justify-end">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={soc.name}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E0E600]/80 text-[#E0E600] transition-all duration-200 hover:scale-110 hover:bg-[#E0E600] hover:text-black"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4 w-4"
                        aria-hidden="true"
                      >
                        <path d={soc.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* STAGE 1: HERITAGE ACTION (Energy Drink 002) */}
          {stage === 1 && (
            <motion.section
              key="stage-heritage"
              aria-label="NITRO Heritage Since 2002"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              onClick={advanceStage}
              className="relative flex flex-1 cursor-pointer flex-col items-center justify-center py-2"
            >
              <div className="relative grid w-full items-center gap-5 lg:grid-cols-12 lg:gap-4">
                {/* Left Monochrome Athlete Card */}
                <motion.div
                  initial={{ opacity: 0, x: -55 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.85)] sm:max-w-[370px] lg:col-span-6 lg:mx-0 lg:max-h-[62dvh] lg:max-w-none"
                >
                  <Image
                    src="/images/soccer-heritage.jpg"
                    alt="Football athlete in monochrome intensity"
                    fill
                    sizes="(max-width: 1024px) 92vw, 48vw"
                    className="object-cover grayscale contrast-125"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/75 via-transparent to-black/45"
                  />
                </motion.div>

                {/* Overlapping Scaled Horizontal Can (clear of "PRODUCING" text on lg+) */}
                <motion.div
                  initial={{
                    x: prevStage === 0 ? 70 : 0,
                    scale: prevStage === 0 ? 0.85 : 0.9,
                    rotate: prevStage === 2 ? -90 : 0,
                    opacity: 0.7,
                  }}
                  animate={{
                    x: 0,
                    scale: 1,
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: -90,
                    scale: 0.65,
                    x: 24,
                    opacity: 0,
                    transition: { duration: 0.45 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 18,
                  }}
                  className="relative z-20 mx-auto -mt-14 w-[78vw] max-w-[460px] sm:-mt-20 sm:w-[62vw] lg:pointer-events-auto lg:absolute lg:left-[37%] lg:top-1/2 lg:mt-0 lg:w-[37vw] lg:max-w-[630px] lg:-translate-x-1/2 lg:-translate-y-1/2"
                >
                  <InteractiveCan3D
                    src="/images/can-hero-clean.png"
                    alt="NITRO Oversized Can Sweeping Across Pitch"
                    width={892}
                    height={338}
                    isHorizontal
                    accentHex="#E0E600"
                    imageClassName="!w-full !h-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      advanceStage();
                    }}
                  />
                </motion.div>

                {/* Right Giant Condensed Kinetic Typography: SINCE 2002 PRODUCING */}
                <motion.div
                  initial={{ opacity: 0, x: 55 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-30 flex flex-col items-center text-center lg:col-span-6 lg:items-end lg:pl-16 xl:pl-20 lg:text-right"
                >
                  <span className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#E0E600]/30 bg-[#E0E600]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0E600]">
                    <Sparkles size={12} />
                    Legacy Formulation
                  </span>

                  <h1 className="font-display italic uppercase leading-[0.86] tracking-[-0.02em] text-[#E0E600] drop-shadow-[0_10px_30px_rgba(224,230,0,0.2)]">
                    <span className="block text-[clamp(2.4rem,6.6vw,6.2rem)]">
                      SINCE
                    </span>
                    <span className="block text-[clamp(2.7rem,7.2vw,6.8rem)]">
                      2002
                    </span>
                    <span className="block whitespace-nowrap text-[clamp(2.05rem,4.9vw,5rem)]">
                      PRODUCING
                    </span>
                  </h1>

                  <p className="mt-3.5 max-w-md text-xs leading-relaxed text-white/70 sm:text-sm">
                    Over two decades crafting competition-grade taurine, B-vitamin, and
                    electrolyte blends trusted by night-shift builders and match-day
                    athletes.
                  </p>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:justify-end"
                  >
                    <button
                      type="button"
                      onClick={() => goToStage(2)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#E0E600] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all hover:bg-[#f2f82e] active:scale-95 sm:text-sm"
                    >
                      <span>Explore All 5 Flavors</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* STAGE 2: 5-FLAVOR LINEUP (Energy Drink 003) */}
          {stage === 2 && (
            <motion.section
              key="stage-lineup"
              aria-label="NITRO 5-Flavor Product Lineup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              className="relative flex flex-1 flex-col justify-between py-2"
            >
              {/* DESKTOP: Authentic 5-Can Pyramid Lineup (lg+) */}
              <div className="my-auto hidden w-full items-end justify-center gap-3 px-2 pt-2 lg:flex xl:gap-7">
                {NITRO_FLAVORS.map((flavor, idx) => {
                  const isSelected = flavor.id === selectedFlavorId;
                  const distanceFromCenter = idx - 2; // -2, -1, 0, +1, +2
                  const heightClass =
                    flavor.tierScale === 1
                      ? "h-[36dvh] max-h-[385px]"
                      : flavor.tierScale > 0.8
                      ? "h-[30dvh] max-h-[320px]"
                      : "h-[24.5dvh] max-h-[260px]";

                  return (
                    <motion.div
                      key={flavor.id}
                      initial={{
                        opacity: 0,
                        x: -distanceFromCenter * 110,
                        y: idx === 2 ? -20 : 28,
                        rotate: idx === 2 && prevStage !== 2 ? -90 : 0,
                        scale: idx === 2 ? 0.75 : 0.65,
                      }}
                      animate={{
                        opacity: isSelected ? 1 : 0.86,
                        x: 0,
                        y: isSelected ? -10 : 0,
                        rotate: 0,
                        scale: isSelected && idx !== 2 ? 1.05 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 115,
                        damping: 18,
                        delay: Math.abs(distanceFromCenter) * 0.06,
                      }}
                      className="group relative flex flex-1 max-w-[225px] flex-col items-center"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedFlavorId(flavor.id)}
                        className="flex w-full cursor-pointer flex-col items-center focus:outline-none"
                      >
                        <div className={`relative flex w-full items-end justify-center ${heightClass}`}>
                          <InteractiveCan3D
                            src={flavor.image}
                            alt={flavor.name}
                            width={249}
                            height={657}
                            spinCount={spinCounts[flavor.id]}
                            accentHex={flavor.accentHex}
                            className="h-full w-auto"
                            imageClassName="h-full w-auto max-h-full"
                          />
                        </div>

                        {/* Glow floor disc matching Figma Ellipse 6-10 */}
                        <div
                          aria-hidden="true"
                          className="mt-2 h-3.5 w-32 rounded-[100%] transition-all duration-300"
                          style={{
                            background: isSelected
                              ? `radial-gradient(closest-side, ${flavor.accentHex}cc, rgba(255,255,255,0.08) 60%, transparent)`
                              : "radial-gradient(closest-side, rgba(255,255,255,0.18), transparent)",
                            boxShadow: isSelected
                              ? `0 0 28px 4px ${flavor.glowRgba}`
                              : "none",
                            transform: isSelected ? "scaleX(1.15)" : "scaleX(0.9)",
                          }}
                        />

                        {/* Label block */}
                        <div className="mt-3 text-center">
                          <p
                            className="font-display text-sm italic uppercase tracking-wider transition-colors xl:text-base"
                            style={{
                              color: isSelected ? flavor.accentHex : "#FFFFFF",
                            }}
                          >
                            {flavor.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-white/55">
                            {flavor.intensity}
                          </p>
                          <p className="mt-1 text-sm font-bold text-white xl:text-base">
                            {flavor.priceLabel}
                          </p>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              {/* MOBILE & TABLET (< lg): Interactive Focused Spotlight + 5-Flavor Dock */}
              <div className="my-auto flex flex-col items-center lg:hidden">
                <div className="relative flex w-full max-w-md items-center justify-center">
                  <button
                    type="button"
                    onClick={() => cycleMobileFlavor(-1)}
                    aria-label="Previous flavor"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600]"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <div className="relative flex flex-1 flex-col items-center px-3">
                    <motion.div
                      key={selectedFlavor.id}
                      initial={{ opacity: 0, scale: 0.88, rotateY: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ type: "spring", stiffness: 160, damping: 18 }}
                      className="flex h-[27dvh] min-h-[195px] max-h-[245px] items-center justify-center sm:h-[31dvh] sm:max-h-[290px]"
                    >
                      <InteractiveCan3D
                        src={selectedFlavor.image}
                        alt={selectedFlavor.name}
                        width={249}
                        height={657}
                        spinCount={spinCounts[selectedFlavor.id]}
                        accentHex={selectedFlavor.accentHex}
                        className="h-full w-auto"
                        imageClassName="h-full w-auto max-h-full"
                      />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="mt-2 h-3 w-36 rounded-[100%]"
                      style={{
                        background: `radial-gradient(closest-side, ${selectedFlavor.accentHex}cc, transparent)`,
                        boxShadow: `0 0 26px 4px ${selectedFlavor.glowRgba}`,
                      }}
                    />

                    <div className="mt-2.5 text-center">
                      <h2
                        className="font-display text-2xl italic uppercase tracking-wide"
                        style={{ color: selectedFlavor.accentHex }}
                      >
                        {selectedFlavor.name}
                      </h2>
                      <p className="text-xs text-white/60">
                        {selectedFlavor.tagline} · {selectedFlavor.intensity}
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        {selectedFlavor.priceLabel}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => cycleMobileFlavor(1)}
                    aria-label="Next flavor"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600]"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* All 5 Mini Flavor Switcher Dock */}
                <div className="mt-4 flex w-full max-w-md items-center justify-between gap-1.5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 sm:gap-2 sm:p-2">
                  {NITRO_FLAVORS.map((f) => {
                    const active = f.id === selectedFlavorId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFlavorId(f.id)}
                        className={`flex min-w-0 flex-1 cursor-pointer flex-col items-center rounded-xl py-2 transition-all ${
                          active
                            ? "bg-white/15 ring-1 ring-white/40"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={f.image}
                          alt={f.name}
                          width={40}
                          height={96}
                          className="h-12 w-auto object-contain"
                        />
                        <span
                          className="mt-1 text-[10px] font-bold tracking-wider"
                          style={{ color: active ? f.accentHex : "#FFFFFF" }}
                        >
                          {f.id.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Flavor Action & Telemetry Strip */}
              <motion.div
                layout
                className="mx-auto mt-4 flex w-full max-w-4xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-md sm:flex-row"
              >
                <div className="text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: selectedFlavor.accentHex }}
                    />
                    <span className="font-display text-sm tracking-wide text-white">
                      {selectedFlavor.name}
                    </span>
                    <span className="text-xs text-white/50">
                      · {selectedFlavor.caffeine} · {selectedFlavor.sugar}
                    </span>
                  </div>
                  <p className="mt-1 max-w-lg text-xs text-white/65">
                    {selectedFlavor.notes}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => triggerCanSpin(selectedFlavor.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600]"
                  >
                    <RotateCw size={14} />
                    <span>3D Spin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addFlavorToCart(selectedFlavor.id)}
                    style={{
                      backgroundColor: selectedFlavor.accentHex,
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-4 py-2 text-xs font-bold uppercase tracking-wide text-black transition-transform hover:scale-105 active:scale-95"
                  >
                    <Plus size={14} />
                    <span>Add {selectedFlavor.priceLabel}</span>
                  </button>
                </div>
              </motion.div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom In-Flow Sticky Stage HUD (zero overlap over buttons or paragraphs) */}
      <footer className="sticky bottom-3 z-30 mt-auto flex justify-center px-4 pb-3 pt-1 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/15 bg-black/85 px-2.5 py-1.5 shadow-2xl backdrop-blur-xl sm:gap-2">
          <button
            type="button"
            onClick={() => stepStage(-1)}
            disabled={stage === 0}
            aria-label="Previous Showcase Scene"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>

          {SHOWCASE_STAGES.map((st) => {
            const active = stage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => goToStage(st.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider transition-all ${
                  active
                    ? "text-black shadow-sm"
                    : "text-white/65 hover:text-white"
                }`}
                style={{
                  backgroundColor: active ? activeAccentHex : "transparent",
                }}
              >
                <span className="mr-1 opacity-75">{st.code}</span>
                <span>{st.label}</span>
              </button>
            );
          })}

          {stage === 2 ? (
            <button
              type="button"
              onClick={() => goToStage(0)}
              aria-label="Replay From Hero"
              title="Replay Hero Sequence"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-[#E0E600]"
            >
              <RotateCcw size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => stepStage(1)}
              aria-label="Next Showcase Scene"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-[#E0E600]"
            >
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      </footer>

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
