"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  RotateCw,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { FlavorId, NITRO_FLAVORS, ShowcaseStage } from "@/data/flavors";
import { FigmaCan } from "@/components/FigmaCan";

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

export function PackCartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onAddFlavor,
  onClear,
}: PackCartDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce((sum, item) => {
    const flavor = NITRO_FLAVORS.find((f) => f.id === item.flavorId);
    return sum + (flavor ? flavor.price * item.qty : 0);
  }, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClear();
      setOrderPlaced(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="pack-cart-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            onClick={onClose}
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
                onClick={onClose}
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
                    const flavor = NITRO_FLAVORS.find((f) => f.id === item.flavorId);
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
                    <span>{subtotal >= 40 ? "FREE EXPRESS" : "5.00 $"}</span>
                  </div>
                  <div className="mb-4 flex items-center justify-between text-base font-bold text-white">
                    <span>Estimated Total</span>
                    <span className="text-[#E0E600]">
                      {(subtotal + (subtotal >= 40 ? 0 : 5)).toFixed(2)} $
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

interface GalleryModalProps {
  open: boolean;
  activeStage: ShowcaseStage;
  onClose: () => void;
  onJumpToStage: (stage: ShowcaseStage) => void;
}

export function GalleryModal({
  open,
  activeStage,
  onClose,
  onJumpToStage,
}: GalleryModalProps) {
  const [inspectIdx, setInspectIdx] = useState(2);
  const [wrapShift, setWrapShift] = useState(0);

  const selected = NITRO_FLAVORS[inspectIdx];
  const coverPositions = ["-27.57%", "-163.54%", "-295.31%"];
  const currentCoverLeft = coverPositions[(wrapShift + 1) % coverPositions.length];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gallery-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            initial={{ scale: 0.95, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0c0c] p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E0E600]">
                  3D Formula Studio & Motion Keyframes
                </p>
                <h2
                  id="gallery-modal-title"
                  className="font-display text-xl text-white sm:text-2xl"
                >
                  NITRO DESIGN GALLERY
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="cursor-pointer rounded-md p-2 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <div className="flex flex-col items-center justify-between rounded-xl border border-white/10 bg-[#121212] p-6 md:col-span-5">
                <div className="relative flex h-64 w-full items-center justify-center">
                  <div
                    className="pointer-events-none absolute h-44 w-44 rounded-full opacity-35 blur-3xl transition-colors duration-300"
                    style={{ backgroundColor: selected.accentHex }}
                  />
                  <FigmaCan
                    alt={selected.name}
                    variant={selected.tier}
                    hueColor={selected.hueColor}
                    coverLeft={currentCoverLeft}
                    coverTransition={{ duration: 0.9, ease: [0.42, 0, 0.58, 1] }}
                    showHighlight={false}
                    className="relative z-10 h-56 w-auto"
                  />
                </div>

                <div className="mt-4 flex w-full items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setWrapShift((s) => s + 1)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:border-[#E0E600] hover:text-[#E0E600]"
                  >
                    <RotateCw size={14} />
                    <span>Rotate Label</span>
                  </button>
                  <span
                    className="text-sm font-bold"
                    style={{ color: selected.accentHex }}
                  >
                    {selected.priceLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-[#E0E600]" />
                    <span className="text-xs uppercase tracking-widest text-white/60">
                      {selected.intensity} · {selected.volume}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl text-white">
                    {selected.name} — {selected.tagline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {selected.notes}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[11px] uppercase text-white/50">Caffeine</p>
                      <p className="mt-0.5 text-sm font-bold text-white">{selected.caffeine}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[11px] uppercase text-white/50">Sugar</p>
                      <p className="mt-0.5 text-sm font-bold text-[#E0E600]">{selected.sugar}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[11px] uppercase text-white/50">Batch Since</p>
                      <p className="mt-0.5 text-sm font-bold text-white">2002</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/50">
                    Select Flavor Edition
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {NITRO_FLAVORS.map((f, idx) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setInspectIdx(idx);
                          setWrapShift((s) => s + 1);
                        }}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                          idx === inspectIdx
                            ? "border-white bg-white/15 text-white"
                            : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/30"
                        }`}
                      >
                        <span
                          className="mr-1.5 inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: f.accentHex }}
                        />
                        {f.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="mb-2 text-xs uppercase tracking-wider text-white/50">
                    Jump Directly to Showcase Stage
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { s: 0 as ShowcaseStage, title: "01 · Hero" },
                      { s: 1 as ShowcaseStage, title: "02 · Since 2002" },
                      { s: 2 as ShowcaseStage, title: "03 · Lineup" },
                    ].map((st) => (
                      <button
                        key={st.s}
                        type="button"
                        onClick={() => {
                          onJumpToStage(st.s);
                          onClose();
                        }}
                        className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                          activeStage === st.s
                            ? "border-[#E0E600] bg-[#E0E600]/15 text-[#E0E600]"
                            : "border-white/15 bg-white/5 text-white/80 hover:border-[#E0E600]/60"
                        }`}
                      >
                        {st.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const validateName = (value: string): string | null => {
    if (!value.trim()) return "Please enter your name.";
    if (!/^[A-Za-z ]+$/.test(value)) {
      return "Name can only contain alphabets and spaces (no numbers or special characters).";
    }
    return null;
  };

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your work email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid work email address.";
    }
    return null;
  };

  const validateInquiry = (value: string): string | null => {
    if (!value.trim()) return "Please enter your inquiry.";
    return null;
  };

  const handleClose = () => {
    setNameError(null);
    setEmailError(null);
    setInquiryError(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextNameError = validateName(name);
    const nextEmailError = validateEmail(email);
    const nextInquiryError = validateInquiry(inquiry);

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setInquiryError(nextInquiryError);

    if (nextNameError || nextEmailError || nextInquiryError) {
      return;
    }

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setEmail("");
      setInquiry("");
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="contact-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ scale: 0.95, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-white/15 bg-[#0c0c0c] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E0E600]">
                  Wholesale & Brand Inquiries
                </p>
                <h2 id="contact-modal-title" className="font-display text-xl text-white">
                  CONTACT NITRO
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close contact dialog"
                className="cursor-pointer rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                <CheckCircle2 className="text-[#E0E600]" size={44} />
                <p className="font-display text-lg text-white">MESSAGE RECEIVED</p>
                <p className="text-sm text-white/65">
                  Our distribution desk will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-white/60"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (val === "") {
                        setNameError(null);
                      } else if (!/^[A-Za-z ]+$/.test(val)) {
                        setNameError(
                          "Name can only contain alphabets and spaces (no numbers or special characters)."
                        );
                      } else {
                        setNameError(null);
                      }
                    }}
                    onBlur={() => {
                      if (name !== "") setNameError(validateName(name));
                    }}
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? "contact-name-error" : undefined}
                    placeholder="Alex Mercer"
                    className={`w-full rounded-lg border bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors ${
                      nameError
                        ? "border-red-500 focus:border-red-400"
                        : "border-white/15 focus:border-[#E0E600]"
                    }`}
                  />
                  {nameError && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {nameError}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-white/60"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      if (emailError) setEmailError(validateEmail(val));
                    }}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "contact-email-error" : undefined}
                    placeholder="team@brand.com"
                    className={`w-full rounded-lg border bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors ${
                      emailError
                        ? "border-red-500 focus:border-red-400"
                        : "border-white/15 focus:border-[#E0E600]"
                    }`}
                  />
                  {emailError && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {emailError}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="contact-inquiry"
                    className="mb-1.5 block text-xs uppercase tracking-wider text-white/60"
                  >
                    Inquiry
                  </label>
                  <textarea
                    id="contact-inquiry"
                    name="inquiry"
                    required
                    rows={3}
                    value={inquiry}
                    onChange={(e) => {
                      const val = e.target.value;
                      setInquiry(val);
                      if (inquiryError) setInquiryError(validateInquiry(val));
                    }}
                    aria-invalid={Boolean(inquiryError)}
                    aria-describedby={inquiryError ? "contact-inquiry-error" : undefined}
                    placeholder="Interested in stocking NITRO 5-flavor packs or event sponsorship..."
                    className={`w-full rounded-lg border bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors ${
                      inquiryError
                        ? "border-red-500 focus:border-red-400"
                        : "border-white/15 focus:border-[#E0E600]"
                    }`}Your Name
                  />
                  {inquiryError && (
                    <p
                      id="contact-inquiry-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {inquiryError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-white/55">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#E0E600]" />
                    Global HQ · Pro Energy Lab
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone size={13} className="text-[#E0E600]" />
                    24/7 Partner Desk
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer bg-[#E0E600] py-3 text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#f0f62d]"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
