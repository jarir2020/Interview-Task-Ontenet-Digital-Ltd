"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MapPin, Phone, X } from "lucide-react";
import { useOverlayDismiss } from "@/components/overlays/useOverlayDismiss";
import { useSafeTimeout } from "@/components/overlays/useSafeTimeout";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const NAME_ALPHA_SPACE_REGEX = /^[A-Za-z ]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates that a contact name is non-empty and contains only letters and spaces. */
function validateName(value: string): string | null {
  if (!value.trim()) return "Please enter your name.";
  if (!NAME_ALPHA_SPACE_REGEX.test(value)) {
    return "Name can only contain alphabets and spaces (no numbers or special characters).";
  }
  return null;
}

/** Validates basic work email formatting after trimming surrounding whitespace. */
function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your work email.";
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid work email address.";
  }
  return null;
}

/** Validates that the inquiry body contains non-whitespace characters. */
function validateInquiry(value: string): string | null {
  if (!value.trim()) return "Please enter your inquiry.";
  return null;
}

function getFieldClassName(hasError: boolean): string {
  return `w-full rounded-lg border bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors ${
    hasError
      ? "border-red-500 focus:border-red-400"
      : "border-white/15 focus:border-[#E0E600]"
  }`;
}

/**
 * Wholesale & sponsorship inquiry modal with live and submit-time validation.
 */
export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const { schedule, cancel } = useSafeTimeout();

  const handleClose = () => {
    cancel();
    if (sent) {
      setSent(false);
      setName("");
      setEmail("");
      setInquiry("");
    }
    setNameError(null);
    setEmailError(null);
    setInquiryError(null);
    onClose();
  };

  useOverlayDismiss({ open, onDismiss: handleClose });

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
    schedule(() => {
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
        // Keyed wrapper prevents backdrop exit ghosting during AnimatePresence unmount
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
              // noValidate suppresses generic native tooltips so inline red errors stay consistent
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
                    maxLength={80}
                    type="text"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (val === "") {
                        setNameError(null);
                      } else if (!NAME_ALPHA_SPACE_REGEX.test(val)) {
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
                    className={getFieldClassName(Boolean(nameError))}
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
                    maxLength={120}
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
                    className={getFieldClassName(Boolean(emailError))}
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
                    maxLength={1000}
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
                    className={getFieldClassName(Boolean(inquiryError))}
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
