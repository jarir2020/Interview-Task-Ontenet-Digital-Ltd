"use client";

import React from "react";
import { SOCIAL_LINKS } from "@/components/showcase/constants";

interface SocialLinksRowProps {
  variant: "desktop" | "mobile";
  className?: string;
}

/**
 * Renders the 4 circular #E0E600 social media icon links used in Stage 0 (Hero).
 */
export function SocialLinksRow({ variant, className = "" }: SocialLinksRowProps) {
  const isDesktop = variant === "desktop";

  return (
    <div
      className={`flex items-center ${
        isDesktop ? "gap-[1.6667cqw]" : "justify-center gap-5 md:justify-end"
      } ${className}`}
    >
      {SOCIAL_LINKS.map((soc) => (
        <a
          key={soc.name}
          href={soc.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={soc.name}
          className={`flex items-center justify-center rounded-full border border-[#E0E600] transition-transform duration-200 hover:scale-110 hover:bg-[#E0E600]/15 ${
            isDesktop ? "h-[2.1875cqw] w-[2.1875cqw]" : "h-10 w-10"
          }`}
        >
          <img
            src={soc.iconSrc}
            alt=""
            draggable={false}
            className={`${
              isDesktop ? soc.desktopIconClass : soc.mobileIconClass
            } object-contain select-none`}
          />
        </a>
      ))}
    </div>
  );
}
