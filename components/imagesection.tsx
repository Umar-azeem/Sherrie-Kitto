"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ImageIcon } from "lucide-react";
import heroImages from "@/data/heroImages.json";

export function ImageClosure() {
  const frameImages = heroImages.frameImages ?? [];
  const [current, setCurrent] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (frameImages.length === 0) return; // nothing to rotate
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % frameImages.length);
    }, heroImages.interval);
    return () => clearInterval(timer);
  }, [frameImages.length]);

  // 🔑 Guard: if no images, render a fallback and stop
  if (frameImages.length === 0) {
    return (
      <div className="relative flex justify-center items-center w-full py-12 px-6">
        <div className="w-full max-w-md aspect-[4/5] rounded-3xl bg-gradient-to-br from-[#2392AA] to-[#0199A4] flex flex-col items-center justify-center gap-3 text-white/80">
          <ImageIcon size={48} strokeWidth={1.5} />
          <span className="text-sm px-6 text-center">
            No hero images configured
          </span>
        </div>
      </div>
    );
  }

  // 🔑 Clamp index in case `current` got out of sync
  const safeIndex = Math.min(Math.max(current, 0), frameImages.length - 1);
  const active = frameImages[safeIndex];

  // 🔑 Belt-and-suspenders: bail if active is somehow still undefined
  if (!active) {
    return null;
  }

  return (
    <div className="relative flex justify-center items-center w-full py-12 px-6">
      {/* Pulsing glow */}
      <motion.div
        className="absolute inset-0 m-auto w-3/4 h-3/4 rounded-full blur-3xl"
        style={{ background: "linear-gradient(135deg, #2392AA, #0199A4)" }}
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.1, 0.95] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Expanding rings */}
      {[0, 1.5].map((delay) => (
        <motion.div
          key={delay}
          className="absolute inset-0 m-auto w-full max-w-md aspect-[4/5] rounded-3xl border-2"
          style={{ borderColor: "#0199A4" }}
          initial={{ opacity: 0.6, scale: 1 }}
          animate={{ opacity: 0, scale: 1.25 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay }}
        />
      ))}

      {/* Floating frame */}
      <motion.div
        className="relative w-full max-w-md aspect-[4/5]"
        animate={{ y: [-12, 12, -12] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Rotating gradient border */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden p-[5px] shadow-2xl">
          <motion.div
            className="absolute -inset-[50%]"
            style={{
              background:
                "conic-gradient(from 0deg, #2392AA, #0199A4, #ffffff, #2392AA, #0199A4, #2392AA)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />

          {/* Inner container */}
          <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden bg-[#0b4f5c]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {failed[active.id] ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/70 bg-gradient-to-br from-[#2392AA] to-[#0199A4]">
                    <ImageIcon size={48} strokeWidth={1.5} />
                    <span className="text-sm px-6 text-center">
                      Add image at {active.src}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                    onError={(e) => {
                      console.error("❌ Image failed:", active.src, e);
                      setFailed((prev) => ({ ...prev, [active.id]: true }));
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Shine sweep */}
            <motion.div
              className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
              initial={{ left: "-40%" }}
              animate={{ left: "140%" }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 3,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>

        {/* Corner brackets */}
        {[
          "top-[-10px] left-[-10px] border-t-4 border-l-4 rounded-tl-2xl",
          "top-[-10px] right-[-10px] border-t-4 border-r-4 rounded-tr-2xl",
          "bottom-[-10px] left-[-10px] border-b-4 border-l-4 rounded-bl-2xl",
          "bottom-[-10px] right-[-10px] border-b-4 border-r-4 rounded-br-2xl",
        ].map((pos, i) => (
          <motion.span
            key={i}
            className={`absolute w-10 h-10 ${pos}`}
            style={{ borderColor: i % 2 === 0 ? "#2392AA" : "#0199A4" }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Floating badge */}
        <motion.div
          className="absolute -left-6 bottom-10 flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-sm font-semibold shadow-xl"
          style={{ color: "#2392AA" }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <CheckCircle size={18} style={{ color: "#0199A4" }} />
          {active.badge}
        </motion.div>

        {/* Orbiting dot */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          <span
            className="absolute -top-2 left-1/2 w-4 h-4 rounded-full"
            style={{ background: "#0199A4", boxShadow: "0 0 15px #0199A4" }}
          />
        </motion.div>

        {/* Dots navigation */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
          {frameImages.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setCurrent(i)}
              aria-label={`Show image ${i + 1}`}
              className="h-2.5 rounded-full transition-all duration-300"
              style={{
                width: i === safeIndex ? 28 : 10,
                background:
                  i === safeIndex ? "#0199A4" : "rgba(255,255,255,0.5)",
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default ImageClosure;