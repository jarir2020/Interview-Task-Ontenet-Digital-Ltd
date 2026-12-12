"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCw, Sparkles, X } from "lucide-react";
import { NITRO_FLAVORS, ShowcaseStage } from "@/data/flavors";
import { FigmaCan } from "@/components/FigmaCan";
import { useOverlayDismiss } from "@/components/overlays/useOverlayDismiss";

interface GalleryModalProps {
  open: boolean;
  activeStage: ShowcaseStage;
  onClose: () => void;
  onJumpToStage: (stage: ShowcaseStage) => void;
}

// Horizontal wrap offsets matching the 3 Figma keyframe positions around the cylinder
const WRAP_COVER_POSITIONS = ["-27.57%", "-163.54%", "-295.31%"] as const;

const STAGE_JUMPS: { stage: ShowcaseStage; title: string }[] = [
  { stage: 0, title: "01 · Hero" },
  { stage: 1, title: "02 · Since 2002" },
  { stage: 2, title: "03 · Lineup" },
];

/**
 * Interactive flavor studio dialog allowing inspection of each can's cylindrical
 * wrap texture, nutritional specs, and direct jumps across the 3 showcase scenes.
 */
export function GalleryModal({
  open,
  activeStage,
  onClose,
  onJumpToStage,
}: GalleryModalProps) {
  const [inspectIdx, setInspectIdx] = useState(2); // Default to flagship Nitro Green
  const [wrapShift, setWrapShift] = useState(0);

  const selected = NITRO_FLAVORS[inspectIdx];
  const currentCoverLeft =
    WRAP_COVER_POSITIONS[(wrapShift + 1) % WRAP_COVER_POSITIONS.length];

  useOverlayDismiss({ open, onDismiss: onClose });

  return (
    <AnimatePresence>
      {open && (
        // Keyed root ensures backdrop fades out cleanly without ghosting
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
              {/* Left Preview Card: Cylindrical Can + Label Wrap Rotation */}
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

              {/* Right Column: Formula Specs, Flavor Selector & Stage Jumps */}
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
                    {NITRO_FLAVORS.map((flavor, idx) => (
                      <button
                        key={flavor.id}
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
                          style={{ backgroundColor: flavor.accentHex }}
                        />
                        {flavor.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="mb-2 text-xs uppercase tracking-wider text-white/50">
                    Jump Directly to Showcase Stage
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {STAGE_JUMPS.map((st) => (
                      <button
                        key={st.stage}
                        type="button"
                        onClick={() => {
                          onJumpToStage(st.stage);
                          onClose();
                        }}
                        className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                          activeStage === st.stage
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
