"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { FlavorId, NavTarget, ShowcaseStage } from "@/data/flavors";
import { DesktopArtboard } from "@/components/showcase/DesktopArtboard";
import { MobileShowcase } from "@/components/showcase/MobileShowcase";
import { CartItem, PackCartDrawer } from "@/components/overlays/PackCartDrawer";
import { GalleryModal } from "@/components/overlays/GalleryModal";
import { ContactModal } from "@/components/overlays/ContactModal";

/**
 * Top-level showcase orchestrator coordinating the active stage (0..2),
 * keyboard/wheel/swipe input, cart state, and modal/drawer overlays.
 */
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

  // Arrow-key navigation between stages when no overlay dialog is blocking focus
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

  // Desktop scroll-wheel stage stepping with debounce lock to prevent rapid multi-skips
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

  return (
    <MotionConfig reducedMotion="user">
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

        // Horizontal swipe moves between scenes while preserving normal vertical scrolling
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepStage(dx < 0 ? 1 : -1);
        }
      }}
      className="relative min-h-dvh w-full bg-black"
    >
      {/* Fixed viewport radial studio gradient so tall mobile views never clip at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 nitro-stage-bg"
      />

      <DesktopArtboard
        stage={stage}
        cartCount={cartCount}
        onAdvanceStage={advanceStage}
        onGoToStage={goToStage}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onAddFlavorToCart={addFlavorToCart}
      />

      <MobileShowcase
        stage={stage}
        cartCount={cartCount}
        onAdvanceStage={advanceStage}
        onGoToStage={goToStage}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onAddFlavorToCart={addFlavorToCart}
      />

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
    </MotionConfig>
  );
}
