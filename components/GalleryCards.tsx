"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
function GalleryCards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const cards = [
    { id: 1, src: "/img/sk4.jpg", title: "First-Time Buyers", alt: "First-time home buyers" },
    { id: 2, src: "/img/sk2.jpeg", title: "Growing Families", alt: "Growing family at home" },
    { id: 3, src: "/img/sk3.jpeg", title: "Seasoned Homeowners", alt: "Seasoned homeowners" },
    { id: 4, src: "/img/sk4.jpg", title: "Jumbo Financing", alt: "Jumbo loan financing" },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl p-[3px] shadow-xl hover:shadow-2xl transition-shadow duration-300"
              style={{ background: "linear-gradient(135deg, #2392AA, #0199A4)" }}
            >
              <div className="relative aspect-[4/5] rounded-[1.4rem] overflow-hidden bg-[#0b4f5c]">
                {failed[card.id] ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/80 bg-gradient-to-br from-[#2392AA] to-[#0199A4]">
                    <ImageIcon size={40} strokeWidth={1.5} />
                    <span className="text-xs px-4 text-center">Add image at {card.src}</span>
                  </div>
                ) : (
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={() => setFailed((prev) => ({ ...prev, [card.id]: true }))}
                  />
                )}

                {/* Caption overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0b4f5c]/90 via-[#0b4f5c]/50 to-transparent">
                  <h3 className="text-white text-lg font-semibold drop-shadow">
                    {card.title}
                  </h3>
                  <div className="mt-2 h-1 w-10 rounded-full bg-[#0199A4] transition-all duration-300 group-hover:w-20" />
                </div>

                {/* Shine on hover */}
                <div className="absolute inset-0 pointer-events-none -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default GalleryCards;