// components/BeforeAfterSlider.tsx

"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(50);
  const smoothX = useSpring(x, { stiffness: 120, damping: 20 });

  // REACTIVE transforms
  const width = useTransform(smoothX, (v) => `${v}%`);
  const left = useTransform(smoothX, (v) => `${v}%`);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;

    x.set(Math.max(0, Math.min(100, percent)));
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] rounded-3xl overflow-hidden select-none"
      onMouseMove={(e) => updatePosition(e.clientX)}
      onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
    >
      {/* AFTER */}
      <Image
        src="/after.png"
        alt="After"
        fill
        className="object-cover"
      />

      {/* BEFORE */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ width }}
      >
        <Image
          src="/before.png"
          alt="Before"
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Divider */}
      <motion.div
        className="absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.7)]"
        style={{ left }}
      />

      {/* Handle */}
      <motion.div
        drag="x"
        dragConstraints={containerRef}
        dragElastic={0}
        onDrag={(e) => updatePosition(e.clientX)}
        className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full backdrop-blur-md bg-white/30 border border-white/60 shadow-xl flex items-center justify-center cursor-ew-resize"
        style={{ left, transform: "translate(-50%, -50%)" }}
      >
        <div className="w-[2px] h-6 bg-white" />
      </motion.div>

      {/* Labels */}
      <div className="absolute top-4 left-4 text-white text-xs sm:text-sm font-semibold tracking-wider bg-black/40 px-3 py-1 rounded-full backdrop-blur">
        BEFORE
      </div>

      <div className="absolute top-4 right-4 text-white text-xs sm:text-sm font-semibold tracking-wider bg-black/40 px-3 py-1 rounded-full backdrop-blur">
        AFTER
      </div>
    </motion.div>
  );
}