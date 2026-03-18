// components/hero-typing-section.tsx

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

/* ================= DATA ================= */

const dynamicWords = ["Renovasi", "Interior", "Exterior"];

const slides = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/services/interior.png",
  "/hero4.jpg",
];

export default function HeroTypingSection() {

  /* ================= TYPING ================= */

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = dynamicWords[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setIsDeleting(true), 1200);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setIsDeleting(false);
          setWordIndex((i) => (i + 1) % dynamicWords.length);
        }
      }
    }, isDeleting ? 40 : 70);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  /* ================= INFINITE SLIDER ================= */

  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const ANIMATION_DURATION = 1000;
  const AUTO_DELAY = 5000;

  const extendedSlides = useMemo(() => {
    return [...slides, slides[0]];
  }, []);

  const goNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setIndex((prev) => prev - 1);
  };

  /* AUTO SLIDE */
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      goNext();
    }, AUTO_DELAY);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  /* RESET LOOP */
  useEffect(() => {
    if (index === slides.length) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(0);
      }, ANIMATION_DURATION);
    } else if (index < 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setIndex(slides.length - 1);
      }, ANIMATION_DURATION);
    } else {
      const t = setTimeout(() => setIsTransitioning(false), ANIMATION_DURATION);
      return () => clearTimeout(t);
    }
  }, [index]);

  return (
    <section className="w-full bg-white pt-16 lg:pt-20 pb-16 overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

        {/* ================= LEFT ================= */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-5 py-2 text-sm font-semibold text-blue-700">
            Modulo Space | {text}
            <span className="animate-pulse">|</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-gray-900">
            Wujudkan
            <br />
            Interior Hunian
            <br />
            Impianmu
          </h1>

          <p className="text-gray-600 max-w-lg">
            Kami membantu menciptakan ruang yang fungsional,
            efisien dan berkualitas dengan pendekatan desain modern
            dan pengerjaan profesional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/custom"
              className="bg-[#0F172A] hover:bg-[#1E293B] text-white py-3 px-6 rounded-xl font-semibold text-center transition"
            >
              Custom Interior
            </Link>

            <Link
              href="/produk"
              className="border border-[#0F172A] text-[#0F172A] py-3 px-6 rounded-xl font-semibold text-center hover:bg-gray-100 transition"
            >
              Cari Furniture
            </Link>
          </div>
        </motion.div>

{/* ================= RIGHT SLIDER ================= */}
<div className="w-full overflow-hidden">

  <div
    className={`flex ${
      isTransitioning
        ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        : ""
    }`}
    style={{
      transform: `translateX(-${index * 50}%)`,
    }}
  >
    {extendedSlides.map((src, i) => (
      <div
        key={i}
        className="w-full lg:w-1/2 flex-shrink-0 px-3"
      >
        <div className="relative h-[320px] sm:h-[380px] lg:h-[440px] rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={src}
            alt="Hero"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    ))}
  </div>

  {/* CONTROLS */}
  <div className="flex justify-start mt-6">
    <div className="flex gap-4">
      <button
        onClick={goPrev}
        className="w-12 h-12 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full flex items-center justify-center shadow-lg transition"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={goNext}
        className="w-12 h-12 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full flex items-center justify-center shadow-lg transition"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  </div>
</div>
      </div>
    </section>
  );
}