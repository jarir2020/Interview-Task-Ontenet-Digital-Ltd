"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { FLAVOR_BY_ID, FlavorId, NITRO_FLAVORS } from "@/data/flavors";
import { FigmaCan } from "@/components/FigmaCan";
import { useOverlayDismiss } from "@/components/overlays/useOverlayDismiss";
import { useSafeTimeout } from "@/components/overlays/useSafeTimeout";

/** Represents a single flavor line item in the pack cart drawer. */
export interface CartItem {
  flavorId: FlavorId;
  qty: number;
}

interface PackCartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (flavorId: FlavorId, delta: number) => void;
  onAddFlavor: (flavorId: FlavorId) => void;
  onClear: () => void;
}

const FREE_SHIPPING_THRESHOLD = 40;
const STANDARD_SHIPPING_FEE = 5;

/**
 * Slide-over shopping bag drawer triggered by the navbar/hero Buy Now CTAs
 * or by selecting any flavor in Stage 2 (Lineup).
 */
export function PackCartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onAddFlavor,
  onClear,
}: PackCartDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { schedule, cancel } = useSafeTimeout();

  const subtotal = items.reduce((sum, item) => {
    const flavor = FLAVOR_BY_ID[item.flavorId];
    return sum + (flavor ? flavor.price * item.qty : 0);
  }, 0);

  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  const handleClose = () => {
    cancel();
    if (orderPlaced) {
      onClear();
      setOrderPlaced(false);
    }
    onClose();
  };

  useOverlayDismiss({ open, onDismiss: handleClose });

  const handleCheckout = () => {
    if (orderPlaced) return;
    setOrderPlaced(true);
    schedule(() => {
      onClear();
      setOrderPlaced(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        // Keyed wrapper ensures backdrop unmounts cleanly alongside drawer exit
        <motion.div
          key="pack-cart-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Shopping Bag"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0b0b0b] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="text-[#E0E600]" size={20} />
                <h2 className="font-display text-lg uppercase tracking-wide text-white">
                  NITRO Pack Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="cursor-pointer rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {orderPlaced ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <CheckCircle2 className="text-[#E0E600]" size={48} />
                <p className="font-display text-xl text-white">ORDER CONFIRMED</p>
                <p className="max-w-xs text-sm text-white/65">
                  Your high-intensity NITRO pack is queued for dispatch. Stay energized.
                </p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col justify-between py-6">
                <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center">
                  <p className="text-sm text-white/75">
                    Your pack is currently empty. Add any formula below:
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 overflow-y-auto pr-1">
                  {NITRO_FLAVORS.map((flavor) => (
                    <div
                      key={flavor.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="flex items-center gap-3">
                        <FigmaCan
                          alt={flavor.name}
                          variant={flavor.tier}
                          hueColor={flavor.hueColor}
                          showHighlight={false}
                          className="h-14 w-auto shrink-0"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">{flavor.name}</p>
                          <p className="text-xs text-white/60">
                            {flavor.tagline} · {flavor.priceLabel}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddFlavor(flavor.id)}
                        className="cursor-pointer bg-[#E0E600] px-3 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-105"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                  {items.map((item) => {
                    const flavor = FLAVOR_BY_ID[item.flavorId];
                    if (!flavor) return null;

                    return (
                      <div
                        key={flavor.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <FigmaCan
                            alt={flavor.name}
                            variant={flavor.tier}
                            hueColor={flavor.hueColor}
                            showHighlight={false}
                            className="h-16 w-auto shrink-0"
                          />
                          <div>
                            <p className="text-sm font-bold text-white">{flavor.name}</p>
                            <p className="text-xs text-white/60">{flavor.tagline}</p>
                            <p
                              className="mt-1 text-xs font-semibold"
                              style={{ color: flavor.accentHex }}
                            >
                              {flavor.priceLabel}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(flavor.id, -1)}
                            aria-label={`Decrease ${flavor.name} quantity`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-white/15 bg-white/5 text-white hover:border-[#E0E600]"
                          >
                            {item.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                          </button>
                          <span className="w-5 text-center text-sm font-medium">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(flavor.id, 1)}
                            aria-label={`Increase ${flavor.name} quantity`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-white/15 bg-white/5 text-white hover:border-[#E0E600]"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="mb-1 flex items-center justify-between text-xs text-white/60">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? "FREE EXPRESS" : `${STANDARD_SHIPPING_FEE}.00 $`}</span>
                  </div>
                  <div className="mb-4 flex items-center justify-between text-base font-bold text-white">
                    <span>Estimated Total</span>
                    <span className="text-[#E0E600]">
                      {(subtotal + shippingCost).toFixed(2)} $
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full cursor-pointer bg-[#E0E600] py-3 text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#f0f62d]"
                  >
                    Complete Order
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
