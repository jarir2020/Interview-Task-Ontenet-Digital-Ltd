"use client";

import React, { useCallback, useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

interface InteractiveCan3DProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  tiltMax?: number;
  spinCount?: number;
  accentHex?: string;
  isHorizontal?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export function InteractiveCan3D({
  src,
  alt,
  width,
  height,
  className = "",
  imageClassName = "",
  priority = false,
  tiltMax = 14,
  spinCount = 0,
  accentHex = "#E0E600",
  isHorizontal = false,
  onClick,
}: InteractiveCan3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltMax, tiltMax]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltMax * 0.75, -tiltMax * 0.75]);
  const glarePos = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glareBg = useMotionTemplate`linear-gradient(${
    isHorizontal ? "175deg" : "105deg"
  }, transparent ${glarePos}%, rgba(255,255,255,0.22) calc(${glarePos}% + 8%), transparent calc(${glarePos}% + 22%))`;

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    },
    [rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      className={`relative flex select-none items-center justify-center [perspective:1200px] ${className}`}
    >
      <motion.div
        animate={{
          rotateY: spinCount * 360,
        }}
        transition={{
          rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-full w-full items-center justify-center will-change-transform"
      >
        {/* Ambient metallic glow rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full opacity-30 blur-2xl transition-opacity duration-300"
          style={{ background: accentHex }}
        />

        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          draggable={false}
          className={`relative z-10 max-h-full w-auto object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.88)] ${imageClassName}`}
        />

        {/* Cylindrical dynamic light glaze strictly masked to the can PNG contour */}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBg,
            mixBlendMode: "screen",
            maskImage: `url(${src})`,
            WebkitMaskImage: `url(${src})`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
          className="pointer-events-none absolute inset-0 z-20 opacity-55"
        />
      </motion.div>
    </div>
  );
}
