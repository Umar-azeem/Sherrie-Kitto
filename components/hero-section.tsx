"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  User,
  FileText,
  CheckCircle,
  CircleUserRound,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export function HeroSection() {
  const steps = [
    { icon: User, text: "Tell Us About Yourself", href: "/about/contact" },
    { icon: FileText, text: "Get a Quick Quote", href: "/about/testimonials" },
    { icon: CheckCircle, text: "Apply Today", href: "/about/contact" },
  ];

  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-white py-20 md:py-32"
      style={{
        background: "linear-gradient(to right, #1D87A1, #30ACBF, #2D89A1)/20",
      }}
    >
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/img/hero.png"
          alt="Hero background"
          fill
          className="object-cover opacity-50"
          priority
        />
      </div>

      {/* Animated background orbs */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl z-10"
        animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl z-10"
        animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ================= LEFT SIDE ================= */}
          <div className="text-center lg:text-left">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{
                textShadow:
                  "0 10px 30px rgba(0,0,0,0.25), 0 0 20px rgba(255,255,255,0.15)",
                transform: "perspective(600px) rotateX(2deg)",
              }}
            >
              <span className="bg-clip-text w-full text-transparent bg-gradient-to-r from-white via-blue-50 to-white">
                Sherrie Kitto
              </span>
            </motion.h1>

            <motion.p
              className="text-2xl sm:text-3xl my-4 md:text-4xl font-light mt-2 text-white/80 tracking-[0.3em] uppercase"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Senior Loan Officer
            </motion.p>
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="flex flex-col items-start gap-4 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <h1 className="flex flex-row gap-2">
                  <CircleUserRound
                    size={26}
                    className="text-white shrink-0 drop-shadow-lg"
                    strokeWidth={1.5}
                  />
                  <span className="text-lg font-medium text-white/95 text-left">
                    NMLS ID# 501919
                  </span>
                </h1>
                <p className="flex flex-row justify-center gap-2">
                  <FileText
                    size={26}
                    className="text-white shrink-0 drop-shadow-lg"
                    strokeWidth={1.5}
                  />
                  219 North 19th Avenue Office 12, Bozeman, MT 59718 
                </p>
              </div>
            </motion.div>

            {/* Three Steps – stacked on the left */}
            <motion.div
              className="mt-10 flex flex-col gap-4 max-w-md mx-auto lg:mx-0"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Link
                    href={step.href}
                    className="flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  >
                    <step.icon
                      size={36}
                      className="text-white shrink-0 drop-shadow-lg"
                      strokeWidth={1.5}
                    />
                    <span className="text-lg font-medium text-white/95 text-left">
                      {step.text}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* 3D Interactive CTA Button */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                setRotate({ x: y * 10, y: x * 10 });
              }}
              onMouseLeave={() => setRotate({ x: 0, y: 0 })}
              style={{ perspective: "800px" }}
            >
              <Link
                href="/about/contact"
                className="inline-flex items-center gap-3 px-10 py-4 text-lg font-semibold text-[#1D87A1] bg-white rounded-full shadow-2xl hover:shadow-white/30 transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(10px)`,
                  boxShadow: "0 20px 40px -10px rgba(0,0,0,0.4)",
                }}
              >
                Get Started
                <ArrowRight
                  size={24}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>

          {/* ================= RIGHT SIDE (IMAGE) ================= */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            {/* glow behind image */}
            <div className="absolute inset-0 m-auto w-3/4 h-3/4 bg-white/20 rounded-full blur-3xl" />

            <motion.div
              className="relative w-full max-w-md aspect-[4/5] p-3 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl"
              animate={{ y: [-12, 12, -12] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "perspective(1000px) rotateY(-6deg)" }}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/img/sk.jpg" // 👈 put your image here
                  alt="Happy homeowners"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
