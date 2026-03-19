"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { extracurriculars } from "@/data/extracurricular";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

export function ExtracurricularSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="extracurricular" className="relative scroll-mt-28 bg-linear-to-b from-slate-950 to-slate-900 text-slate-50 py-24">
      <SectionHeader 
        title="Extracurricular" 
        subtitle="Activities, hackathons, and beyond the classroom." 
      />

      <div className="container mx-auto px-4 md:px-6 mt-12 max-w-7xl">
        <div className="flex h-[500px] w-full gap-2 md:gap-4">
          {extracurriculars.map((item, index) => {
            const isHovered = hoveredIndex === index;
            // When none are hovered, let's keep all equal, or maybe make the first one active by default?
            // Actually, let's just make them all equal if nothing is hovered, or one expanded if hovered.
            const isActive = hoveredIndex === null ? index === 0 : isHovered;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                layout
                initial={false}
                animate={{
                  flex: isActive ? 4 : 1,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={cn(
                  "relative h-full overflow-hidden rounded-3xl cursor-pointer transition-all duration-500",
                  isActive ? "ring-2 ring-primary/50 shadow-2xl" : "opacity-80 grayscale-[30%] hover:grayscale-0"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-in-out hover:scale-105"
                  priority={index === 0}
                />
                
                {/* Gradient Overlay */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t transition-opacity duration-500",
                  isActive 
                    ? "from-black/80 via-black/40 to-transparent opacity-100" 
                    : "from-black/60 to-black/20 opacity-70"
                )} />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <div className="relative h-full w-full">
                    {/* Vertical Title for non-active state */}
                    <div 
                      className={cn(
                        "absolute bottom-0 left-1/2 -translate-x-1/2 transition-opacity duration-300 whitespace-nowrap",
                        isActive ? "opacity-0 invisible" : "opacity-100 visible delay-200"
                      )}
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      <span className="text-xl md:text-2xl font-bold tracking-widest text-white/90 uppercase">
                        {item.title}
                      </span>
                    </div>

                    {/* Full content for active state */}
                    <motion.div 
                      className={cn(
                        "absolute bottom-0 left-0 right-0 flex flex-col items-center text-center transition-all duration-500",
                        isActive ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-8 pointer-events-none"
                      )}
                    >
                      <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-3 tracking-tight drop-shadow-lg">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-base text-white/80 max-w-lg mb-6 line-clamp-2 md:line-clamp-none">
                        {item.description}
                      </p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-2.5 rounded-full border border-white/50 text-white font-medium hover:bg-white/20 transition-colors backdrop-blur-sm"
                        >
                          View Details
                        </a>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}