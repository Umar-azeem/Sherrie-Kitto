"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Shield,
  Users,
  TrendingUp,
  Sparkles,
  Building2,
  Handshake,
  ChevronRight,
} from "lucide-react";

// Floating icons component (motion graphics)
const FloatingIcons = () => {
  const icons = [
    // { Icon: Shield, delay: 0, x: "10%", y: "20%" },
    { Icon: Calculator, delay: 0.5, x: "85%", y: "30%" },
    // { Icon: Users, delay: 1, x: "15%", y: "75%" },
    { Icon: TrendingUp, delay: 1.5, x: "80%", y: "80%" },
    { Icon: Building2, delay: 2, x: "50%", y: "5%" },
    // { Icon: Handshake, delay: 2.5, x: "5%", y: "50%" },
  ];

  return (
    <>
      {icons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-[#1D87A1]/10 backdrop-blur-md border border-[#1D87A1]/20 shadow-xl"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0, rotate: -20 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            y: [0, -15, 0],
          }}
          transition={{
            delay: 0.5 + delay * 0.3,
            duration: 0.8,
            type: "spring",
            stiffness: 100,
            y: {
              duration: 4 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay * 0.2,
            },
          }}
        >
          <Icon size={24} className="text-[#1D87A1]/80" strokeWidth={1.5} />
        </motion.div>
      ))}
    </>
  );
};

// Animated background orbs – now in brand color with low opacity
const BackgroundOrbs = () => {
  return (
    <>
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-[#1D87A1]/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-[#1D87A1]/5 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1D87A1]/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </>
  );
};

export function FooterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-white py-16 md:py-20 text-[#1D87A1]"
    >
      {/* Background Elements */}
      <BackgroundOrbs />
      <FloatingIcons />

      {/* Animated particle dots – using brand color with low opacity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#1D87A1]/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Top Section: Disclaimer + Link */}
          

          <div>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center gap-3 mb-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.4,
                  type: "spring",
                  stiffness: 200,
                }}
                className="p-2 rounded-xl bg-[#1D87A1]/10 backdrop-blur-sm border border-[#1D87A1]/10"
              >
                <Sparkles size={20} className="text-[#1D87A1]" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl md:text-xl font-bold text-[#1D87A1] uppercase"
              >
                How It Works
              </motion.h3>
            </motion.div>

            {/* Main Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[#1D87A1]/80 text-sm sm:text-base leading-relaxed max-w-5xl"
            >
              Right now, one of the biggest hurdles for most buyers is interest
              rates. With CMG Home Loans' exclusive List & Lock™ advantage, you
              can ensure buyers get a discounted market rate on their mortgage,
              AND you can advertise lower market rates in your listing and your
              open houses. It's a win/win for sellers and buyers. It helps you
              attract more interest, sell faster, and in most cases save more
              money than a price reduction. And it helps buyers gain the peace
              of mind of a lower interest rate and more affordable access to the
              American Dream.
            </motion.p>

            {/* Steps Graphic Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 mb-8 relative"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 items-start relative z-10">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-full border-[3px] border-[#84B740] flex items-center justify-center bg-white mb-6 z-10">
                    <span className="text-2xl font-bold text-[#1D87A1]">1</span>
                  </div>
                  <p className="text-[#1D87A1] text-sm md:text-base leading-relaxed px-2 font-medium">
                    Determine the seller concessions you wish to contribute
                    toward a lower rate
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-full border-[3px] border-[#84B740] flex items-center justify-center bg-white mb-6 z-10">
                    <span className="text-2xl font-bold text-[#1D87A1]">2</span>
                  </div>
                  <p className="text-[#1D87A1] text-sm md:text-base leading-relaxed px-2 font-medium">
                    Secure a discounted rate (this will be transferred to the
                    buyer)
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-full border-[3px] border-[#84B740] flex items-center justify-center bg-white mb-6 z-10">
                    <span className="text-2xl font-bold text-[#1D87A1]">3</span>
                  </div>
                  <p className="text-[#1D87A1] text-sm md:text-base leading-relaxed px-2 font-medium">
                    Market your house with a below-average rate, attract more
                    buyers, and sell faster!
                  </p>
                </div>

                {/* Step 4 (Optional) */}
                <div className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 flex items-center justify-center mb-6 z-10 relative">
                    {/* Custom $ Save Graphic */}
                    <svg
                      viewBox="0 0 100 50"
                      className="w-24 h-auto overflow-visible"
                    >
                      <path
                        d="M 10 40 Q 30 10 50 30 T 90 20"
                        fill="none"
                        stroke="#1D87A1"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="20"
                        y="35"
                        fontFamily="cursive, sans-serif"
                        fontSize="24"
                        fontWeight="bold"
                        fill="#1D87A1"
                        fontStyle="italic"
                      >
                        $
                      </text>
                      <text
                        x="38"
                        y="32"
                        fontFamily="cursive, sans-serif"
                        fontSize="22"
                        fontWeight="bold"
                        fill="#1D87A1"
                        fontStyle="italic"
                      >
                        Save
                      </text>
                    </svg>
                  </div>
                  <p className="text-[#1D87A1] text-sm md:text-base leading-relaxed px-2 font-medium">
                    Save up to $5,000* in closing costs on your next purchase
                    loan!
                  </p>
                </div>
              </div>

              {/* Connecting Lines (Desktop Only) */}
              <div className="hidden md:block absolute top-[32px] left-[12%] right-[12%] h-[1px] z-0">
                {/* Solid Lines */}
                <div className="absolute top-0 left-0 w-[66%] h-full bg-gray-300"></div>
                {/* Dashed Line for Optional */}
                <div className="absolute top-0 right-0 w-[34%] h-full border-t-2 border-dashed border-gray-300"></div>

                {/* "OPTIONAL" Text */}
                <div className="absolute top-[-10px] right-[15%] bg-white px-2 text-xs font-bold tracking-widest text-gray-400">
                  OPTIONAL
                </div>
              </div>
            </motion.div>
            
          </div>
          <div className="flex  flex-col items-start justify-start  gap-4 my-12 py-12 border-b border-[#1D87A1]/10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex items-center gap-3 mb-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.4,
                  type: "spring",
                  stiffness: 200,
                }}
                className="p-2 rounded-xl bg-[#1D87A1]/10 backdrop-blur-sm border border-[#1D87A1]/10"
              >
                <Sparkles size={20} className="text-[#1D87A1]" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xl md:text-xl font-bold text-[#1D87A1]"
              >
                TESTIMONIALS
              </motion.h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#1D87A1]/70 flex flex-row text-xs sm:text-sm leading-relaxed max-w-xl text-center sm:text-left"
            >
              ★★★★★ Harold C. Sherry was great throughout the whole process I've
              done several loans over the years with her and she always is
              looking out for my best interest to get me the best rate and fees
              for financing or refinancing. She's the only one that I call now.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/about/testimonials"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D87A1] backdrop-blur-sm hover:bg-[#1D87A1]/20 border border-[#1D87A1]/20 rounded-xl text-sm font-medium text-white hover:text-[#1D87A1] transition-all duration-300 group"
              >
                See All TESTIMONIALS
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
