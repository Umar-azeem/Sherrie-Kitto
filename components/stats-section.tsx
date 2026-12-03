"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import GalleryCards from "./GalleryCards";

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      value: "28+",
      label: "years in the financial industry",
    },
    {
      value: "20+",
      label: "years dedicated to mortgage lending",
    },
    {
      value: "Since 2002",
      label: "guiding buyers through every loan type",
    },
  ];

  return (
    <section
      className="bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] text-white py-16 md:py-24"
      ref={ref}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base md:text-lg font-light uppercase tracking-widest mt-2 text-white/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-white py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1D87A1] mb-8"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6 text-base sm:text-lg leading-relaxed text-gray-700"
        >
          <p>
            With over 28 years in the financial industry and more than two
            decades devoted solely to mortgage lending, I bring both deep
            expertise and a genuine passion for helping people achieve the dream
            of homeownership. Since 2002, I’ve guided buyers through every type
            of loan—from Conventional, FHA, VA, and Rural Development to complex
            Jumbo financing—always with a focus on clarity, care, and results.
          </p>
          <p>
            A graduate of Montana State University with a Bachelor’s degree in
            Finance, I pride myself on building lasting relationships based on
            trust, communication, and service. Buying a home is one of life’s
            biggest milestones, and I’m honored to walk alongside my clients
            through every step of the journey.
          </p>
          <p>
            Outside of work, I’m a proud wife and part of a busy, blended family
            with five amazing kids. I’m also the devoted human to the best dog
            around—Ruby—who keeps life fun and grounded. Whether I’m working with
            first-time buyers, growing families, or seasoned homeowners, my goal
            is always the same: to serve with integrity, heart, and experience.
          </p>
        </motion.div>
        <GalleryCards  />
      </div>
    </section>
  );
}

export default function CombinedSection() {
  return (
    <>
      <StatsSection />
      <AboutSection />
    </>
  );
}