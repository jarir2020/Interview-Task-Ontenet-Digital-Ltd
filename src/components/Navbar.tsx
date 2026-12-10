"use client";

import React, { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, NavTarget, ShowcaseStage } from "@/data/flavors";

interface NavbarProps {
  activeStage: ShowcaseStage;
  cartCount: number;
  onNavigate: (target: NavTarget) => void;
  onOpenCart: () => void;
}

export function Navbar({
  activeStage,
  cartCount,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLinkActive = (target: NavTarget) => {
    if (target === "home" && activeStage === 0) return true;
    if (target === "about" && activeStage === 1) return true;
    if (target === "shop" && activeStage === 2) return true;
    return false;
  };

  const handleLinkClick = (target: NavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto flex max-w-[1640px] items-center justify-between px-5 py-4 sm:px-8 lg:px-14 lg:py-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          aria-label="NITRO Home"
          className="group flex items-center gap-1.5 text-left focus:outline-none"
        >
          <span className="font-display text-2xl italic tracking-tight text-[#E0E600] transition-transform duration-200 group-hover:scale-105 sm:text-[28px]">
            NiTRO
          </span>
        </button>

        {/* Desktop Centered Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-9 md:flex lg:gap-14"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.target);
            return (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className={`relative cursor-pointer text-sm font-normal tracking-wide transition-colors duration-200 focus:outline-none ${
                  active
                    ? "text-[#E0E600]"
                    : "text-white/85 hover:text-[#E0E600]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-1.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-[#E0E600]"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Buy Now + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#E0E600] px-5 py-2.5 text-xs font-semibold tracking-wide text-black shadow-[0_0_24px_rgba(224,230,0,0.22)] transition-all duration-200 hover:bg-[#f0f62d] hover:shadow-[0_0_30px_rgba(224,230,0,0.45)] active:scale-95 sm:px-7 sm:py-2.5 sm:text-sm"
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
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E0E600]/60 hover:text-[#E0E600] md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile Navigation"
            className="absolute inset-x-4 top-[72px] z-50 rounded-xl border border-white/10 bg-[#0d0d0d]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item.target);
                return (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleLinkClick(item.target)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-4 text-left text-base font-medium transition-colors ${
                      active
                        ? "bg-[#E0E600]/15 text-[#E0E600]"
                        : "text-white/90 hover:bg-white/5 hover:text-[#E0E600]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#E0E600]" />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#E0E600] px-4 text-sm font-semibold text-black"
              >
                <ShoppingBag size={16} />
                <span>Open Pack Bag ({cartCount})</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
