"use client";

import React, { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, NavTarget } from "@/data/flavors";
import { useOverlayDismiss } from "@/components/overlays/useOverlayDismiss";

interface NavbarProps {
  cartCount: number;
  onNavigate: (target: NavTarget) => void;
  onOpenCart: () => void;
}

/**
 * Desktop navbar matching exact Figma Navigation bar geometry (1745x44 inside 1920x1098).
 */
export function DesktopFigmaNavbar({
  cartCount,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  return (
    <header
      className="pointer-events-auto absolute left-[4.5833%] top-[2.9144%] z-40 flex h-[4.0073%] w-[90.8854%] items-center justify-between"
      aria-label="Primary Navigation"
    >
      <button
        type="button"
        onClick={() => onNavigate("home")}
        aria-label="NITRO Home"
        className="shrink-0 cursor-pointer focus:outline-none"
      >
        <img
          src="/figma/nitro-logo.svg"
          alt="NiTRO"
          draggable={false}
          className="h-auto w-[3.75cqw] select-none"
        />
      </button>

      <nav className="flex w-[44.1667cqw] shrink-0 items-center justify-between text-[max(11px,0.8333cqw)] font-normal leading-[1.5] text-white">
        {NAV_LINKS.map((item) => (
          <button
            key={item.target}
            type="button"
            onClick={() => onNavigate(item.target)}
            className="shrink-0 cursor-pointer whitespace-nowrap transition-colors duration-200 hover:text-[#E0E600] focus:outline-none"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Sharp rectangular CTA matches Figma; cart count badge renders only after adding items */}
      <button
        type="button"
        onClick={onOpenCart}
        className="flex h-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none bg-[#E0E600] px-[2.3438cqw] text-[max(11px,0.8333cqw)] font-medium leading-[1.5] text-black transition-colors duration-200 hover:bg-[#eef533] active:scale-95"
      >
        <span className="whitespace-nowrap">Buy Now</span>
        {cartCount > 0 && (
          <span className="inline-flex h-[1.15cqw] min-w-[1.15cqw] items-center justify-center rounded-full bg-black px-1 text-[0.6cqw] font-bold text-[#E0E600]">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  );
}

/**
 * Responsive Mobile & Tablet Navbar (< lg) preserving exact Figma visual tokens.
 */
export function MobileNavbar({
  cartCount,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useOverlayDismiss({
    open: mobileMenuOpen,
    onDismiss: () => setMobileMenuOpen(false),
    lockScroll: false,
  });

  const handleLinkClick = (target: NavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="relative z-40 w-full lg:hidden">
      <div className="mx-auto flex items-center justify-between px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          aria-label="NITRO Home"
          className="cursor-pointer focus:outline-none"
        >
          <img
            src="/figma/nitro-logo.svg"
            alt="NiTRO"
            draggable={false}
            className="h-auto w-[68px] select-none sm:w-[74px]"
          />
        </button>

        <nav
          aria-label="Tablet Navigation"
          className="hidden items-center gap-8 text-sm font-normal text-white md:flex"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="cursor-pointer transition-colors hover:text-[#E0E600]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex cursor-pointer items-center gap-2 rounded-none bg-[#E0E600] px-5 py-2.5 text-xs font-medium text-black transition-colors hover:bg-[#eef533] active:scale-95 sm:px-7 sm:text-sm"
          >
            <span>Buy Now</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1.5 text-[11px] font-bold text-[#E0E600]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 bg-black/40 text-white transition-colors hover:border-[#E0E600] hover:text-[#E0E600] md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile Navigation"
            className="absolute inset-x-4 top-[68px] z-50 border border-white/15 bg-[#0c0c0c]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="flex min-h-[44px] w-full cursor-pointer items-center px-3 text-left text-base font-normal text-white transition-colors hover:bg-white/5 hover:text-[#E0E600]"
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-[#E0E600] px-4 text-sm font-medium text-black"
              >
                <ShoppingBag size={16} />
                <span>Buy Now {cartCount > 0 ? `(${cartCount})` : ""}</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
